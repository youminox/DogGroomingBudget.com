import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { ClusterSlug } from "./site";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  proTip?: string;
}

export interface ComparisonRow {
  model: string;
  bestFor: string;
  keySpec: string;
  priceTier: string;
  verdict: string;
}

export interface TransactionalModelReview {
  brand: string;
  model: string;
  badge: string;
  bestFor: string;
  priceRange: string;
  specs: string[];
  summary: string;
  competitorNote: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface ArticleDataTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleFAQ {
  question: string;
  answer: string;
}

export interface ArticleData {
  id: number;
  slug: string;
  type: "transactional" | "informational";
  cluster: ClusterSlug;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  h1: string;
  metaDescription: string;
  quickAnswer: string;
  keyTakeaways: string[];
  author: string;
  readTimeMinutes: number;
  wordCount: number;
  seoStatus: "indexed" | "vault";
  releaseAt: string;
  publishedAt: string;
  updatedAt: string;
  requiresImage: boolean;
  heroImage: string | null;
  heroAlt: string | null;
  amazonBrandsModels: string[];
  comparisonTable?: ComparisonRow[];
  modelReviews?: TransactionalModelReview[];
  dataTable?: ArticleDataTable;
  sections: ArticleSection[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
    bullets: string[];
  };
  faqs: ArticleFAQ[];
  relatedClusterSlugs: string[];
}

export interface ArticleCardDTO {
  id: number;
  slug: string;
  type: "transactional" | "informational";
  cluster: ClusterSlug;
  title: string;
  metaDescription: string;
  readTimeMinutes: number;
  publishedAt: string;
  updatedAt: string;
  heroImage: string | null;
  heroAlt: string | null;
  primaryModels: string[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

export function getTodayIso(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/**
 * Core Vercel ISR Vault Gate (modeled on fuxion.site):
 * - Returns true for Day-1 "indexed" articles.
 * - Returns true for "vault" articles once todayIso >= article.releaseAt
 *   (unless paused via VAULT_DRIP_DISABLED="true" or VAULT_PAUSE_UNTIL="YYYY-MM-DD").
 */
export function isArticlePublished(
  article: Pick<ArticleData, "seoStatus" | "releaseAt">,
  now: Date = new Date()
): boolean {
  const status = article.seoStatus ?? "indexed";
  if (status === "indexed") return true;
  if (status !== "vault" || !article.releaseAt) return false;
  if (process.env.VAULT_DRIP_DISABLED === "true") return false;
  const todayIso = getTodayIso(now);
  const pauseUntil = (process.env.VAULT_PAUSE_UNTIL || "").trim();
  if (pauseUntil && todayIso < pauseUntil) return false;
  return todayIso >= article.releaseAt;
}

let cachedAll: ArticleData[] | null = null;

function readAllArticlesFromDisk(): ArticleData[] {
  if (process.env.NODE_ENV === "production" && cachedAll) return cachedAll;
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();
  const list: ArticleData[] = [];
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const parsed = JSON.parse(raw) as ArticleData;
      if (parsed && parsed.slug) list.push(parsed);
    } catch {
      // Skip malformed partial file safely
    }
  }
  list.sort((a, b) => a.id - b.id);
  if (process.env.NODE_ENV === "production") cachedAll = list;
  return list;
}

/**
 * Returns ALL written articles on disk (indexed + vault) for generateStaticParams on /[slug]/.
 * Vault articles render with robots: { index: false, follow: true } before releaseAt.
 */
export function getAllRenderableArticles(): ArticleData[] {
  return readAllArticlesFromDisk();
}

export function getArticleBySlug(slug: string): ArticleData | undefined {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (fs.existsSync(filePath)) {
    try {
      return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
    } catch {
      return undefined;
    }
  }
  return readAllArticlesFromDisk().find((a) => a.slug === slug);
}

/**
 * Returns ONLY currently published & indexable articles (evaluated dynamically per ISR cycle).
 */
export function getPublishedArticles(now: Date = new Date()): ArticleData[] {
  return readAllArticlesFromDisk().filter((a) => isArticlePublished(a, now));
}

export function getPublishedArticlesByCluster(
  cluster: ClusterSlug,
  now: Date = new Date()
): ArticleData[] {
  return getPublishedArticles(now).filter((a) => a.cluster === cluster);
}

/**
 * Strictly powers the Home Visual Gear Gallery:
 * ONLY published transactional articles with real generated .webp images (requiresImage === true).
 */
export function getFeaturedVisualArticles(
  now: Date = new Date()
): ArticleData[] {
  return getPublishedArticles(now).filter(
    (a) =>
      a.type === "transactional" &&
      a.requiresImage === true &&
      Boolean(a.heroImage)
  );
}

export function toArticleCardDTO(a: ArticleData): ArticleCardDTO {
  return {
    id: a.id,
    slug: a.slug,
    type: a.type,
    cluster: a.cluster,
    title: a.title,
    metaDescription: a.metaDescription,
    readTimeMinutes: a.readTimeMinutes,
    publishedAt: a.publishedAt,
    updatedAt: a.updatedAt,
    heroImage: a.requiresImage && a.heroImage ? a.heroImage : null,
    heroAlt: a.requiresImage && a.heroAlt ? a.heroAlt : null,
    primaryModels: (a.amazonBrandsModels || []).slice(0, 3),
  };
}

export interface SearchIndexDTO {
  slug: string;
  title: string;
  type: "transactional" | "informational";
}

export function getPublishedSearchDTOs(now: Date = new Date()): SearchIndexDTO[] {
  return getPublishedArticles(now).map((a) => ({
    slug: a.slug,
    title: a.title,
    type: a.type,
  }));
}

/**
 * Dynamic anti-orphan interlinking:
 * Always links ONLY to currently published articles (never to unpublished vault URLs),
 * deterministically rotated so every newly unlocked vault article immediately receives internal links.
 */
export function getDynamicRelatedArticles(
  article: ArticleData,
  limit = 6,
  now: Date = new Date()
): ArticleCardDTO[] {
  const published = getPublishedArticles(now);
  const bySlug = new Map(published.map((p) => [p.slug, p]));
  const picked: ArticleData[] = [];
  const seen = new Set<string>([article.slug]);

  // 1. Honor curated safe relatedClusterSlugs first (only if currently published)
  for (const s of article.relatedClusterSlugs || []) {
    const found = bySlug.get(s);
    if (found && !seen.has(found.slug)) {
      picked.push(found);
      seen.add(found.slug);
    }
  }

  // 2. Rotate through same-cluster published siblings to guarantee 0 orphan pages as vault unlocks
  const sameCluster = published.filter(
    (p) => p.cluster === article.cluster && !seen.has(p.slug)
  );
  if (sameCluster.length > 0) {
    const start = (article.id * 3) % sameCluster.length;
    for (let i = 0; i < sameCluster.length && picked.length < limit; i++) {
      const candidate = sameCluster[(start + i) % sameCluster.length];
      if (!seen.has(candidate.slug)) {
        picked.push(candidate);
        seen.add(candidate.slug);
      }
    }
  }

  // 3. Cross-cluster fallback if needed (e.g., during early pilot testing)
  if (picked.length < limit) {
    for (const p of published) {
      if (picked.length >= limit) break;
      if (!seen.has(p.slug)) {
        picked.push(p);
        seen.add(p.slug);
      }
    }
  }

  return picked.slice(0, limit).map(toArticleCardDTO);
}
