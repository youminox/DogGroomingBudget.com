#!/usr/bin/env node
/**
 * Syncs DogGroomingBudget.com article metadata to Supabase (`doggroomingbudget_articles`)
 * via the `doggroomingbudget-chat` Edge Function `sync_articles` action.
 * Respects ISR vault status: marks currently published articles active=true and locked vault articles active=false.
 */
import fs from "node:fs";
import path from "node:path";

const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/doggroomingbudget-chat";
const SYNC_KEY = "dgb-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

const CLUSTER_NAMES = {
  "clippers-and-blades": "Dog Clippers, A5 Blades & Trimmers",
  "dryers-and-vacuums": "High-Velocity Dryers & Grooming Vacuums",
  "tables-and-bathing-stations": "Grooming Tables, Elevated Tubs & Sprayers",
  "brushes-shears-and-deshedding": "Slicker Brushes, Rakes & Grooming Shears",
  "shampoos-and-coat-care": "Dog Shampoos, Gallon Concentrates & Detanglers",
  "nails-ears-and-hygiene": "Nail Grinders, Clippers, Ears & Paw Care",
  "breed-grooming-budgets": "Breed Grooming Costs & DIY Coat Schedules",
  "salon-costs-and-diy-savings": "US Salon Pricing, Mobile Fees & Break-Even Math",
};

const todayIso = new Date().toISOString().slice(0, 10);
const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  const isPublished =
    a.seoStatus === "indexed" ||
    (a.seoStatus === "vault" && a.releaseAt && todayIso >= a.releaseAt);
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    excerpt: a.metaDescription,
    featured_image: a.requiresImage && a.heroImage ? a.heroImage : null,
    read_time: `${a.readTimeMinutes || 6} min read`,
    search_text: `${a.title} ${a.primaryKeyword} ${(a.secondaryKeywords || []).join(" ")} ${(a.amazonBrandsModels || []).join(" ")}`.toLowerCase(),
    active: Boolean(isPublished),
  };
});

const CHUNK = 120;
let synced = 0;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: slice }),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) {
    console.error("Sync failed on chunk", i, json);
    process.exit(1);
  }
  synced += json.synced || slice.length;
  console.log(`Synced ${synced} / ${rows.length} articles to Supabase...`);
}
const activeCount = rows.filter((r) => r.active).length;
console.log(
  `SUPABASE SYNC COMPLETE: ${synced} articles synced (${activeCount} active today, ${synced - activeCount} scheduled in vault).`
);
