import { NextResponse } from "next/server";
import {
  getPublishedArticles,
  getPublishedArticlesByCluster,
} from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildUrlSet(
  entries: { loc: string; lastmod: string; changefreq: string; priority: string }[]
): string {
  const rows = entries
    .map(
      (e) => `  <url>
    <loc>${escapeXml(e.loc)}</loc>
    <lastmod>${escapeXml(e.lastmod)}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rows}
</urlset>`;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ name: string }> }
) {
  const { name } = await context.params;
  const published = getPublishedArticles();
  const siteMax = published.reduce(
    (acc, a) => ((a.updatedAt || a.releaseAt) > acc ? a.updatedAt || a.releaseAt : acc),
    "2026-12-16"
  );

  if (name === "core.xml") {
    const coreUrls = [
      { loc: `${SITE_URL}/`, lastmod: siteMax, changefreq: "daily", priority: "1.0" },
      ...CLUSTERS.map((c) => {
        const cPub = getPublishedArticlesByCluster(c.slug);
        const cMax = cPub.reduce(
          (acc, a) => ((a.updatedAt || a.releaseAt) > acc ? a.updatedAt || a.releaseAt : acc),
          "2026-12-16"
        );
        return {
          loc: `${SITE_URL}/category/${c.slug}/`,
          lastmod: cMax,
          changefreq: "weekly",
          priority: "0.85",
        };
      }),
      { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, lastmod: "2026-12-22", changefreq: "monthly", priority: "0.7" },
      { loc: `${SITE_URL}/about/`, lastmod: "2026-12-16", changefreq: "monthly", priority: "0.5" },
      { loc: `${SITE_URL}/affiliate-disclosure/`, lastmod: "2026-12-16", changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/privacy-policy/`, lastmod: "2026-12-16", changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/terms-of-service/`, lastmod: "2026-12-16", changefreq: "yearly", priority: "0.3" },
      { loc: `${SITE_URL}/legal-notice/`, lastmod: "2026-12-16", changefreq: "yearly", priority: "0.3" },
    ];
    return new NextResponse(buildUrlSet(coreUrls), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
      },
    });
  }

  if (name === "transactional.xml") {
    const txUrls = published
      .filter((a) => a.type === "transactional")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || a.releaseAt,
        changefreq: "weekly",
        priority: a.requiresImage ? "0.9" : "0.8",
      }));
    return new NextResponse(buildUrlSet(txUrls), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
      },
    });
  }

  if (name === "informational.xml") {
    const infoUrls = published
      .filter((a) => a.type === "informational")
      .map((a) => ({
        loc: `${SITE_URL}/${a.slug}/`,
        lastmod: a.updatedAt || a.releaseAt,
        changefreq: "monthly",
        priority: "0.75",
      }));
    return new NextResponse(buildUrlSet(infoUrls), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
      },
    });
  }

  return new NextResponse("Not found", { status: 404 });
}
