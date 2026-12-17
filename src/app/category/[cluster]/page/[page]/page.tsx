import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ArticleCard from "@/components/ArticleCard";
import {
  getPublishedArticlesByCluster,
  toArticleCardDTO,
} from "@/lib/articles";
import { CLUSTER_MAP, SITE_URL, type ClusterSlug } from "@/lib/site";

export const revalidate = 86400;
const PER_PAGE = 24;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const def = CLUSTER_MAP[cluster as ClusterSlug];
  const pageNum = Number(page);
  if (!def || !Number.isInteger(pageNum) || pageNum < 2) {
    return { title: "Page Not Found" };
  }
  const canonical = `${SITE_URL}/category/${def.slug}/page/${pageNum}/`;
  return {
    title: `${def.name} — Page ${pageNum}`,
    description: `${def.description} (Page ${pageNum})`,
    alternates: { canonical },
  };
}

export default async function CategoryPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const def = CLUSTER_MAP[cluster as ClusterSlug];
  const pageNum = Number(page);
  if (!def || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const published = getPublishedArticlesByCluster(def.slug);
  const totalPages = Math.max(1, Math.ceil(published.length / PER_PAGE));
  if (pageNum > totalPages) notFound();

  const start = (pageNum - 1) * PER_PAGE;
  const slice = published.slice(start, start + PER_PAGE).map(toArticleCardDTO);

  return (
    <div className="wrap py-10 sm:py-14">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: def.name, href: `/category/${def.slug}/` },
          { label: `Page ${pageNum}` },
        ]}
      />

      <header className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-9">
        <h1 className="font-display text-3xl sm:text-4xl text-[#1a3d1a]">
          {def.name} — Page {pageNum}
        </h1>
        <p className="mt-2 text-sm text-[#4b5563]">
          Showing guides {start + 1}–{Math.min(start + PER_PAGE, published.length)} of{" "}
          {published.length} published guides in {def.shortName}.
        </p>
      </header>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slice.map((art) => (
          <ArticleCard key={art.slug} article={art} showImage={Boolean(art.heroImage)} />
        ))}
      </div>

      <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-2">
        <Link
          href={pageNum === 2 ? `/category/${def.slug}/` : `/category/${def.slug}/page/${pageNum - 1}/`}
          className="rounded-full border border-[#cfead2] bg-white px-4 py-2 text-xs font-bold text-[#1a3d1a] hover:border-[#E86A10]"
        >
          ← Previous
        </Link>
        <span className="rounded-full bg-[#1a3d1a] px-4 py-2 text-xs font-bold text-white">
          Page {pageNum} of {totalPages}
        </span>
        {pageNum < totalPages && (
          <Link
            href={`/category/${def.slug}/page/${pageNum + 1}/`}
            className="rounded-full bg-[#E86A10] px-4 py-2 text-xs font-bold text-white hover:bg-[#d45e0d]"
          >
            Next →
          </Link>
        )}
      </nav>
    </div>
  );
}
