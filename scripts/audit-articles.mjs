#!/usr/bin/env node
/**
 * Automated SEO, Word Count, Anti-Cliché, Brand/Model, Interlinking & Image Cap Auditor
 *
 * Usage:
 *   node scripts/audit-articles.mjs              (audits all written articles, marks valid ones completed in seo-plan.json)
 *   node scripts/audit-articles.mjs --all        (strict full-site audit requiring 240/240 completed & 20/20 images)
 *   node scripts/audit-articles.mjs --no-update  (dry-run audit without modifying data/seo-plan.json)
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMG_BYTES = 100 * 1024;

const BANNED_PHRASES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "whether you are a seasoned pro or a beginner",
  "in conclusion,",
  "game-changer",
  "game changer",
  "without further ado",
  "tapestry of",
];

function countWords(str) {
  return String(str || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/[^a-zA-Z0-9'-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

function collectArticleProse(art) {
  const parts = [
    art.h1,
    art.quickAnswer,
    ...(art.keyTakeaways || []),
  ];
  if (Array.isArray(art.comparisonTable)) {
    for (const r of art.comparisonTable) {
      parts.push(r.model, r.bestFor, r.keySpec, r.priceTier, r.verdict);
    }
  }
  if (Array.isArray(art.modelReviews)) {
    for (const m of art.modelReviews) {
      parts.push(
        m.brand,
        m.model,
        m.badge,
        m.bestFor,
        m.priceRange,
        ...(m.specs || []),
        m.summary,
        m.competitorNote,
        ...(m.pros || []),
        ...(m.cons || [])
      );
    }
  }
  if (art.dataTable) {
    parts.push(art.dataTable.caption, ...(art.dataTable.headers || []));
    for (const row of art.dataTable.rows || []) parts.push(...row);
  }
  for (const s of art.sections || []) {
    parts.push(s.heading, ...(s.paragraphs || []), ...(s.bullets || []), s.proTip || "");
  }
  if (art.buyingGuide) {
    parts.push(
      art.buyingGuide.heading,
      ...(art.buyingGuide.paragraphs || []),
      ...(art.buyingGuide.bullets || [])
    );
  }
  for (const f of art.faqs || []) {
    parts.push(f.question, f.answer);
  }
  return parts.join(" ");
}

const args = process.argv.slice(2);
const requireAll = args.includes("--all");
const noUpdate = args.includes("--no-update");

const plan = fs
  .readFileSync(PLAN_PATH, "utf8")
  .split("\n")
  .filter(Boolean)
  .map((l) => JSON.parse(l));
const bySlug = new Map(plan.map((p) => [p.slug, p]));

const failures = [];
let checked = 0;
let passed = 0;
let updatedCount = 0;

const existingImages = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];

if (existingImages.length > 20) {
  failures.push(`GLOBAL IMAGE CAP VIOLATION: ${existingImages.length} .webp files found (max 20)`);
}

for (const item of plan) {
  const filePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(filePath)) {
    if (requireAll) failures.push(`MISSING FILE: ${item.slug}.json`);
    continue;
  }

  checked++;
  const itemErrors = [];
  let art;
  try {
    art = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (e) {
    failures.push(`INVALID JSON: ${item.slug}.json (${e.message})`);
    continue;
  }

  const prose = collectArticleProse(art);
  const wc = countWords(prose);
  const lowerProse = prose.toLowerCase();

  // 1. Word count floor
  if (item.type === "transactional" && wc < 1100) {
    itemErrors.push(`wordCount ${wc} < 1100 strict minimum`);
  }
  if (item.type === "informational" && wc < 850) {
    itemErrors.push(`wordCount ${wc} < 850 strict minimum`);
  }

  // 2. Metadata & status alignment
  if (art.slug !== item.slug) itemErrors.push(`slug mismatch`);
  if (art.type !== item.type) itemErrors.push(`type mismatch`);
  if (art.cluster !== item.cluster) itemErrors.push(`cluster mismatch`);
  if (art.seoStatus !== item.seoStatus) itemErrors.push(`seoStatus mismatch (${art.seoStatus} vs ${item.seoStatus})`);
  if (art.releaseAt !== item.releaseAt) itemErrors.push(`releaseAt mismatch (${art.releaseAt} vs ${item.releaseAt})`);
  if (!art.h1 || art.h1.length < 15) itemErrors.push(`missing/short h1`);
  if (!art.title || !art.metaDescription) itemErrors.push(`missing title/metaDescription`);
  if (!Array.isArray(art.faqs) || art.faqs.length < 3) itemErrors.push(`needs >= 3 FAQs`);
  if (!Array.isArray(art.sections) || art.sections.length < 3) itemErrors.push(`needs >= 3 sections`);

  // 3. Transactional models & comparison matrix check
  if (item.type === "transactional") {
    if (!Array.isArray(art.comparisonTable) || art.comparisonTable.length < 3) {
      itemErrors.push(`missing comparisonTable (>= 3 rows)`);
    }
    if (!Array.isArray(art.modelReviews) || art.modelReviews.length < 3) {
      itemErrors.push(`missing modelReviews (>= 3 real models)`);
    }
    // Check brand tokens appear in prose
    const firstModelBrand = (item.amazonBrandsModels[0] || "").split(/\s+/)[0].toLowerCase();
    if (firstModelBrand && !lowerProse.includes(firstModelBrand)) {
      itemErrors.push(`missing primary brand "${firstModelBrand}" in prose`);
    }
  } else {
    if (!art.dataTable || !Array.isArray(art.dataTable.rows) || art.dataTable.rows.length < 3) {
      itemErrors.push(`informational missing structured dataTable (>= 3 rows)`);
    }
  }

  // 4. Anti-cliché AI phrase check
  for (const phrase of BANNED_PHRASES) {
    if (lowerProse.includes(phrase)) {
      itemErrors.push(`contains banned AI cliché: "${phrase}"`);
    }
  }

  // 5. Image rules
  if (item.requiresImage === true) {
    if (!art.heroImage || !art.heroAlt) {
      itemErrors.push(`requiresImage=true but heroImage/heroAlt missing`);
    } else {
      const imgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
      if (!fs.existsSync(imgPath)) {
        itemErrors.push(`missing generated WebP image at public/images/articles/${item.slug}.webp`);
      } else {
        const bytes = fs.statSync(imgPath).size;
        if (bytes >= MAX_IMG_BYTES || bytes < 2000) {
          itemErrors.push(`image size invalid: ${bytes} bytes (must be 2KB..100KB)`);
        }
      }
    }
  } else {
    if (art.requiresImage === true || art.heroImage !== null) {
      itemErrors.push(`non-image article must have requiresImage:false and heroImage:null`);
    }
  }

  // 6. Interlinking safety (no future noindex vault links)
  for (const rel of art.relatedClusterSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) itemErrors.push(`unknown related slug: ${rel}`);
    else if (target.releaseAt > item.releaseAt) {
      itemErrors.push(`links to future vault slug ${rel} (${target.releaseAt} > ${item.releaseAt})`);
    }
  }

  // Update stored wordCount if drifted
  if (itemErrors.length === 0) {
    passed++;
    if (art.wordCount !== wc) {
      art.wordCount = wc;
      art.readTimeMinutes = Math.max(4, Math.round(wc / 210));
      if (!noUpdate) fs.writeFileSync(filePath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
    if (item.status !== "completed") {
      item.status = "completed";
      updatedCount++;
    }
  } else {
    failures.push(`${item.slug} (${wc}w): ${itemErrors.join("; ")}`);
  }
}

if (requireAll && existingImages.length !== 20) {
  failures.push(`Expected EXACTLY 20 .webp images in public/images/articles/, found ${existingImages.length}`);
}

if (!noUpdate && updatedCount > 0) {
  fs.writeFileSync(PLAN_PATH, plan.map((o) => JSON.stringify(o)).join("\n") + "\n", "utf8");
}

console.log(`=== ARTICLE AUDIT REPORT ===`);
console.log(`Checked on disk:  ${checked} / ${plan.length}`);
console.log(`Passed gate:      ${passed}`);
console.log(`Marked completed: +${updatedCount} (total completed: ${plan.filter((x) => x.status === "completed").length}/${plan.length})`);
console.log(`WebP images:      ${existingImages.length} / 20 cap`);

if (failures.length > 0) {
  console.error(`\nAUDIT FAILED (${failures.length} issues):`);
  for (const f of failures.slice(0, 30)) console.error("  -", f);
  process.exit(1);
}
console.log("AUDIT PASS: 100% of checked articles meet all SEO, word-count, model, image, and vault rules.");
