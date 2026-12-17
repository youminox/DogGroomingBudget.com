import { NextResponse } from "next/server";
import { getPublishedArticles } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const revalidate = 86400;

function maxLastMod(dates: string[], fallback: string): string {
  return dates.reduce((acc, d) => (d > acc ? d : acc), fallback);
}

export function GET() {
  const published = getPublishedArticles();
  const txDates = published
    .filter((a) => a.type === "transactional")
    .map((a) => a.updatedAt || a.releaseAt);
  const infoDates = published
    .filter((a) => a.type === "informational")
    .map((a) => a.updatedAt || a.releaseAt);

  const coreLastMod = maxLastMod([...txDates, ...infoDates], "2026-12-16");
  const txLastMod = maxLastMod(txDates, "2026-12-16");
  const infoLastMod = maxLastMod(infoDates, "2026-12-16");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_URL}/sitemaps/core.xml</loc>
    <lastmod>${coreLastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/transactional.xml</loc>
    <lastmod>${txLastMod}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_URL}/sitemaps/informational.xml</loc>
    <lastmod>${infoLastMod}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
