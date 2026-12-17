#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & ISR Vault Calendar Auditor for data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const lines = fs.readFileSync(PLAN_PATH, "utf8").split("\n").filter(Boolean);
const plan = lines.map((l) => JSON.parse(l));

const errors = [];
const warnings = [];

// 1. Exact volume checks
const tx = plan.filter((x) => x.type === "transactional");
const info = plan.filter((x) => x.type === "informational");
const imgItems = plan.filter((x) => x.requiresImage === true);
const indexed = plan.filter((x) => x.seoStatus === "indexed");
const vault = plan.filter((x) => x.seoStatus === "vault");

if (plan.length !== 240) errors.push(`Expected 240 total, got ${plan.length}`);
if (tx.length !== 120) errors.push(`Expected 120 transactional, got ${tx.length}`);
if (info.length !== 120) errors.push(`Expected 120 informational, got ${info.length}`);
if (imgItems.length !== 20) errors.push(`Expected EXACTLY 20 requiresImage=true, got ${imgItems.length}`);
if (indexed.length !== 48) errors.push(`Expected 48 Day-1 indexed (20%), got ${indexed.length}`);
if (vault.length !== 192) errors.push(`Expected 192 Vault items (80%), got ${vault.length}`);

// 2. Image rule checks
for (const item of imgItems) {
  if (item.type !== "transactional") errors.push(`Image assigned to non-transactional: ${item.slug}`);
  if (item.seoStatus !== "indexed") errors.push(`Image item NOT in Day-1 indexed wave: ${item.slug}`);
  if (!item.uniqueVisualBrief || item.uniqueVisualBrief.length < 30) {
    errors.push(`Missing/short uniqueVisualBrief for ${item.slug}`);
  }
}
for (const item of info) {
  if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
    errors.push(`Informational item must not require image: ${item.slug}`);
  }
}

// 3. Uniqueness & anti-cannibalization checks
const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const metas = new Set();
const bySlug = new Map(plan.map((x) => [x.slug, x]));

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  if (/\b202\d\b/.test(item.slug)) errors.push(`Year in evergreen slug: ${item.slug}`);
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const t = item.title.trim();
  if (titles.has(t)) errors.push(`Duplicate title: ${t}`);
  titles.add(t);
  if (t.length < 35 || t.length > 65) warnings.push(`Title length ${t.length} (${item.slug}): ${t}`);

  const m = item.metaDescription.trim();
  if (metas.has(m)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  metas.add(m);
  if (m.length < 120 || m.length > 165) warnings.push(`Meta length ${m.length} (${item.slug})`);

  // Amazon models check
  if (item.type === "transactional") {
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 3) {
      errors.push(`Transactional item missing real amazonBrandsModels (>=3): ${item.slug}`);
    }
    if (item.minWords !== 1100) errors.push(`Transactional minWords != 1100: ${item.slug}`);
  } else {
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 1) {
      errors.push(`Informational item missing contextual amazonBrandsModels: ${item.slug}`);
    }
    if (item.minWords !== 850) errors.push(`Informational minWords != 850: ${item.slug}`);
  }

  // Interlinking safety check: NEVER point to a future releaseAt
  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length < 2) {
    errors.push(`Insufficient relatedClusterSlugs: ${item.slug}`);
  } else {
    for (const rel of item.relatedClusterSlugs) {
      const target = bySlug.get(rel);
      if (!target) {
        errors.push(`Unknown relatedClusterSlug ${rel} in ${item.slug}`);
      } else if (target.releaseAt > item.releaseAt) {
        errors.push(`FUTURE NOINDEX LINK VIOLATION: ${item.slug} (${item.releaseAt}) -> ${rel} (${target.releaseAt})`);
      }
    }
  }
}

// 4. Cluster balance & Day-1 minimum >= 3 per cluster
const clusters = [...new Set(plan.map((x) => x.cluster))];
if (clusters.length !== 8) errors.push(`Expected 8 clusters, got ${clusters.length}`);
for (const c of clusters) {
  const cAll = plan.filter((x) => x.cluster === c);
  const cDay1 = cAll.filter((x) => x.seoStatus === "indexed");
  if (cAll.length !== 30) errors.push(`Cluster ${c} expected 30 items, got ${cAll.length}`);
  if (cDay1.length < 3) errors.push(`Cluster ${c} has fewer than 3 Day-1 articles: ${cDay1.length}`);
}

// 5. Vault daily distribution & zero same-cluster same-day collisions
const byDate = new Map();
for (const v of vault) {
  if (!byDate.has(v.releaseAt)) byDate.set(v.releaseAt, []);
  byDate.get(v.releaseAt).push(v);
}
for (const [dateStr, items] of byDate.entries()) {
  if (items.length > 2) errors.push(`Vault spike > 2 articles on ${dateStr}: ${items.length}`);
  const dayClusters = new Set(items.map((x) => x.cluster));
  if (dayClusters.size !== items.length) {
    errors.push(`Same-cluster collision on ${dateStr}: ${items.map((x) => x.cluster).join(", ")}`);
  }
}

// Monthly 30-day window check
const datesSorted = [...byDate.keys()].sort();
const m1 = vault.filter((v) => v.releaseAt >= "2026-12-18" && v.releaseAt <= "2027-01-16").length;
const m2 = vault.filter((v) => v.releaseAt >= "2027-01-17" && v.releaseAt <= "2027-02-15").length;
const m3 = vault.filter((v) => v.releaseAt >= "2027-02-16" && v.releaseAt <= "2027-03-17").length;
const m4 = vault.filter((v) => v.releaseAt >= "2027-03-18" && v.releaseAt <= "2027-04-16").length;
if (m1 !== 48 || m2 !== 48 || m3 !== 48 || m4 !== 48) {
  errors.push(`Monthly 30-day drip cadence off (expected 48 each): [${m1}, ${m2}, ${m3}, ${m4}]`);
}

console.log("=== SEO PLAN AUDIT SUMMARY ===");
console.log(`Total: ${plan.length} (${tx.length} TX + ${info.length} INFO)`);
console.log(`Requires Image: ${imgItems.length} (all TX & Day-1 indexed)`);
console.log(`Day-1 Indexed: ${indexed.length} (${(indexed.length / plan.length * 100).toFixed(1)}%) across ${clusters.length} clusters`);
console.log(`Vault Scheduled: ${vault.length} (${datesSorted[0]} .. ${datesSorted[datesSorted.length - 1]}) -> 30-day windows: [${m1}, ${m2}, ${m3}, ${m4}]`);
console.log(`Warnings: ${warnings.length}`);
if (warnings.length > 0) console.log(warnings.slice(0, 10).join("\n"));

if (errors.length > 0) {
  console.error(`\nFAILED WITH ${errors.length} ERRORS:`);
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("\nPASS: 0 errors, 0% cannibalization, 0 future noindex links, 100% compliant ISR drip calendar.");
