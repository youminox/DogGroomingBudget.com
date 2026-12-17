import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import JsonLd from "@/components/JsonLd";
import {
  getPublishedArticlesByCluster,
  toArticleCardDTO,
} from "@/lib/articles";
import {
  CLUSTERS,
  CLUSTER_MAP,
  SITE_URL,
  type ClusterSlug,
} from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = false;

const PER_PAGE = 24;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = CLUSTER_MAP[cluster as ClusterSlug];
  if (!def) return { title: "Category Not Found" };

  const canonical = `${SITE_URL}/category/${def.slug}/`;
  return {
    title: `${def.name} — Guides & Reviews`,
    description: def.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: `${def.name} | DogGroomingBudget.com`,
      description: def.description,
    },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = CLUSTER_MAP[cluster as ClusterSlug];
  if (!def) notFound();

  const published = getPublishedArticlesByCluster(def.slug);
  const totalPages = Math.max(1, Math.ceil(published.length / PER_PAGE));
  const slice = published.slice(0, PER_PAGE).map(toArticleCardDTO);
  const canonical = `${SITE_URL}/category/${def.slug}/`;

  return (
    <div className="wrap py-10 sm:py-14">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: def.name, item: canonical },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: def.name }]} />

      <header className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-10 shadow-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#B6ECC0] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
            {def.eyebrow}
          </span>
          <span className="rounded-full bg-[#EFFDF0] px-3 py-1 text-xs font-bold text-[#E86A10]">
            {published.length} Published Guides
          </span>
        </div>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl text-[#1a3d1a] leading-tight">
          {def.name}
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#4b5563]">
          {def.description}
        </p>

        {/* Cross-hub navigation pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}/`}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                c.slug === def.slug
                  ? "bg-[#1a3d1a] text-white"
                  : "border border-[#cfead2] bg-[#EFFDF0]/60 text-[#1a3d1a] hover:border-[#1a3d1a]"
              }`}
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </header>

      <section className="mt-10">
        {slice.length === 0 ? (
          <p className="rounded-3xl border border-[#cfead2] bg-white p-8 text-center text-sm text-[#4b5563]">
            New guides in this hub are publishing soon. Explore our interactive budget calculator on the homepage.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {slice.map((art) => (
              <ArticleCard key={art.slug} article={art} showImage={Boolean(art.heroImage)} />
            ))}
          </div>
        )}

        {/* Crawlable HTML Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Category pagination"
            className="mt-10 flex items-center justify-center gap-2"
          >
            <span className="rounded-full bg-[#1a3d1a] px-4 py-2 text-xs font-bold text-white">
              Page 1 of {totalPages}
            </span>
            {Array.from({ length: totalPages - 1 }, (_, idx) => idx + 2).map((p) => (
              <Link
                key={p}
                href={`/category/${def.slug}/page/${p}/`}
                className="rounded-full border border-[#cfead2] bg-white px-4 py-2 text-xs font-bold text-[#1a3d1a] hover:border-[#E86A10] hover:text-[#E86A10]"
              >
                {p}
              </Link>
            ))}
            <Link
              href={`/category/${def.slug}/page/2/`}
              className="rounded-full bg-[#E86A10] px-4 py-2 text-xs font-bold text-white hover:bg-[#d45e0d]"
            >
              Next →
            </Link>
          </nav>
        )}
      </section>
    </div>
  );
}
