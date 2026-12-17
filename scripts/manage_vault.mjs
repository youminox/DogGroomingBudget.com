#!/usr/bin/env node
/**
 * Inspect or manage the Vercel ISR Drip Vault for DogGroomingBudget.com
 *
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs status --as-of 2027-02-16
 *   node scripts/manage_vault.mjs release --count 5
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

function loadPlan() {
  return fs
    .readFileSync(PLAN_PATH, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((l) => JSON.parse(l));
}

function savePlan(plan) {
  fs.writeFileSync(PLAN_PATH, plan.map((o) => JSON.stringify(o)).join("\n") + "\n", "utf8");
}

function isPublished(item, asOf) {
  if (item.seoStatus === "indexed") return true;
  if (item.seoStatus === "vault" && item.releaseAt) return asOf >= item.releaseAt;
  return false;
}

const args = process.argv.slice(2);
const cmd = args[0] || "status";

if (cmd === "status") {
  const asOfIdx = args.indexOf("--as-of");
  const asOf =
    asOfIdx !== -1 && args[asOfIdx + 1]
      ? args[asOfIdx + 1]
      : new Date().toISOString().slice(0, 10);

  const plan = loadPlan();
  const active = plan.filter((x) => isPublished(x, asOf));
  const day1 = plan.filter((x) => x.seoStatus === "indexed");
  const unlocked = plan.filter(
    (x) => x.seoStatus === "vault" && x.releaseAt && asOf >= x.releaseAt
  );
  const pendingVault = plan
    .filter((x) => x.seoStatus === "vault" && x.releaseAt && asOf < x.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

  const writtenFiles = fs.existsSync(ARTICLES_DIR)
    ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).length
    : 0;
  const completedPlan = plan.filter((x) => x.status === "completed").length;

  console.log(`=== DOGGROOMINGBUDGET.COM ISR VAULT STATUS (as of ${asOf}) ===`);
  console.log(`Total planned articles:        ${plan.length} (${completedPlan} completed in plan, ${writtenFiles} JSON files on disk)`);
  console.log(`  Active & indexable now:      ${active.length} (${day1.length} Day-1 + ${unlocked.length} unlocked from vault)`);
  console.log(`  Locked in drip vault:        ${pendingVault.length} (noindex, follow until releaseAt)`);
  console.log(`  Transactional w/ image:      ${plan.filter((x) => x.requiresImage).length} (all Day-1 indexed)`);

  const byCluster = new Map();
  for (const a of active) {
    byCluster.set(a.cluster, (byCluster.get(a.cluster) || 0) + 1);
  }
  console.log("\nActive articles per cluster:");
  for (const [c, cnt] of [...byCluster.entries()].sort()) {
    console.log(`  ${c}: ${cnt}`);
  }

  if (pendingVault.length > 0) {
    const byMonth = new Map();
    for (const v of pendingVault) {
      const ym = v.releaseAt.slice(0, 7);
      byMonth.set(ym, (byMonth.get(ym) || 0) + 1);
    }
    console.log("\nUpcoming monthly drip schedule:");
    for (const [ym, cnt] of [...byMonth.entries()].sort()) {
      console.log(`  ${ym}: +${cnt} articles`);
    }
    console.log("\nNext 8 scheduled releases:");
    for (const v of pendingVault.slice(0, 8)) {
      console.log(`  ${v.releaseAt} | [${v.type.slice(0, 4).toUpperCase()}] [${v.cluster}] /${v.slug}/`);
    }
  }
} else if (cmd === "release") {
  const countIdx = args.indexOf("--count");
  const count = countIdx !== -1 ? Math.max(1, Number(args[countIdx + 1]) || 5) : 5;
  const today = new Date().toISOString().slice(0, 10);
  const plan = loadPlan();
  const pending = plan
    .filter((x) => x.seoStatus === "vault" && x.releaseAt && today < x.releaseAt)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt) || a.id - b.id);

  const promoted = pending.slice(0, count);
  for (const item of promoted) {
    item.seoStatus = "indexed";
    item.releaseAt = today;
    const jsonPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(jsonPath)) {
      const art = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = today;
      art.publishedAt = today;
      art.updatedAt = today;
      fs.writeFileSync(jsonPath, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }
  savePlan(plan);
  console.log(`Manually promoted ${promoted.length} vault articles to indexed (date=${today}):`);
  for (const p of promoted) console.log(`  + /${p.slug}/ (${p.title})`);
} else {
  console.error("Usage: node scripts/manage_vault.mjs <status|release> [--as-of YYYY-MM-DD] [--count N]");
  process.exit(1);
}
