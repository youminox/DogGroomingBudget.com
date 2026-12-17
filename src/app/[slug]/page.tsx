import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  CheckCircle2,
  ListOrdered,
  Lightbulb,
  ShieldCheck,
  Calculator,
  ArrowRight,
} from "lucide-react";
import ReadingProgress from "@/components/ReadingProgress";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import TransactionalProductCards from "@/components/TransactionalProductCards";
import ArticleCard from "@/components/ArticleCard";
import OpenChatButton from "@/components/OpenChatButton";
import JsonLd from "@/components/JsonLd";
import {
  getAllRenderableArticles,
  getArticleBySlug,
  getDynamicRelatedArticles,
  isArticlePublished,
} from "@/lib/articles";
import { CLUSTER_MAP, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllRenderableArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Guide Not Found" };

  const published = isArticlePublished(article);
  const canonical = `${SITE_URL}/${article.slug}/`;
  const hasImage =
    article.type === "transactional" &&
    article.requiresImage === true &&
    Boolean(article.heroImage);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    robots: published
      ? { index: true, follow: true }
      : { index: false, follow: true },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.metaDescription,
      url: canonical,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images:
        hasImage && article.heroImage
          ? [
              {
                url: `${SITE_URL}${article.heroImage}`,
                width: 960,
                height: 540,
                alt: article.heroAlt || article.title,
              },
            ]
          : undefined,
    },
    twitter: {
      card: hasImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const clusterDef = CLUSTER_MAP[article.cluster];
  const canonical = `${SITE_URL}/${article.slug}/`;
  const isTransactional = article.type === "transactional";
  const hasRealPhoto =
    isTransactional && article.requiresImage === true && Boolean(article.heroImage);
  const related = getDynamicRelatedArticles(article, 6);

  // Build Jump-Link TOC
  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable && article.comparisonTable.length > 0) {
    tocItems.push({ id: "quick-comparison", label: "Quick Model Comparison Table" });
  }
  if (isTransactional && article.modelReviews && article.modelReviews.length > 0) {
    tocItems.push({ id: "model-reviews", label: "In-Depth Brand & Model Reviews" });
  }
  for (const s of article.sections || []) {
    tocItems.push({ id: s.id, label: s.heading });
  }
  if (article.buyingGuide) {
    tocItems.push({ id: "buying-guide", label: article.buyingGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Clean Spam-Free JSON-LD (BreadcrumbList + Article + ItemList on transactional; NO fake AggregateRating)
  const ldGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: clusterDef?.name || article.cluster,
          item: `${SITE_URL}/category/${article.cluster}/`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: canonical },
      ],
    },
    {
      "@type": "Article",
      headline: article.h1,
      description: article.metaDescription,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      inLanguage: "en-US",
      image: hasRealPhoto && article.heroImage ? `${SITE_URL}${article.heroImage}` : undefined,
      author: {
        "@type": "Organization",
        name: article.author || `${SITE_NAME} Editorial Team`,
        url: `${SITE_URL}/about/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonical,
      },
    },
  ];

  if (isTransactional && article.modelReviews && article.modelReviews.length > 0) {
    ldGraph.push({
      "@type": "ItemList",
      name: article.h1,
      numberOfItems: article.modelReviews.length,
      itemListElement: article.modelReviews.map((m, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${m.brand} ${m.model}`,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": ldGraph }} />

      <article className="wrap py-8 sm:py-12">
        <div className="mx-auto max-w-4xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              {
                label: clusterDef?.shortName || article.cluster,
                href: `/category/${article.cluster}/`,
              },
              { label: article.title },
            ]}
          />

          {/* Affiliate Disclosure Notice (Near top for Google & FTC compliance) */}
          <div className="mb-5 rounded-2xl border border-[#cfead2] bg-white/85 px-4 py-2.5 text-xs text-[#4b5563]">
            <strong className="text-[#1a3d1a]">Reader Disclosure:</strong> {SITE_DOMAIN} is reader-supported. When you buy through Amazon links on this page, we may earn an affiliate commission at no extra cost to you.{" "}
            <Link href="/affiliate-disclosure/" className="underline text-[#1a3d1a] font-semibold">
              Learn more
            </Link>
            .
          </div>

          {/* TEMPLATE HEADER: Variant A (With Photo - strictly 20 TX pillars) vs Variant B (Typographic Editorial - zero empty photo boxes) */}
          <header className="rounded-3xl border border-[#cfead2] bg-white p-6 sm:p-9 shadow-xs">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <Link
                href={`/category/${article.cluster}/`}
                className="rounded-full bg-[#B6ECC0] px-3 py-1 text-[#1a3d1a] hover:bg-[#1a3d1a] hover:text-white transition-colors"
              >
                {clusterDef?.shortName || article.cluster}
              </Link>
              <span
                className={`rounded-full px-3 py-1 ${
                  isTransactional
                    ? "bg-[#E86A10]/12 text-[#E86A10]"
                    : "bg-[#EFFDF0] text-[#1a3d1a]"
                }`}
              >
                {isTransactional ? "Hands-On Equipment Comparison" : "US Grooming Budget & Care Guide"}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl sm:text-5xl leading-[1.08] tracking-tight text-[#1a3d1a]">
              {article.h1}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EFFDF0] pt-4 text-xs text-[#4b5563]">
              <span className="font-semibold text-[#1a3d1a]">
                By {article.author || "DogGroomingBudget Research Team"}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#E86A10]" />
                Updated {article.updatedAt || article.releaseAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#E86A10]" />
                {article.readTimeMinutes} min read
              </span>
            </div>

            {/* Direct Answer / Quick Verdict Box (Featured Snippet & Retention Hook) */}
            <div className="mt-6 rounded-2xl border-l-4 border-[#E86A10] bg-[#EFFDF0] p-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E86A10]">
                {isTransactional ? "Quick Verdict" : "Direct Answer"}
              </p>
              <p className="mt-1.5 text-sm sm:text-base leading-relaxed font-medium text-[#1a3d1a]">
                {article.quickAnswer}
              </p>
            </div>

            {/* VARIANT A ONLY: Realistic <100 KB WebP Photograph (Zero empty img tags on Variant B) */}
            {hasRealPhoto && article.heroImage && (
              <figure className="mt-6 overflow-hidden rounded-2xl border border-[#cfead2] bg-[#EFFDF0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.heroImage}
                  alt={article.heroAlt || article.title}
                  width={960}
                  height={540}
                  className="h-auto w-full object-cover"
                />
              </figure>
            )}

            {/* Key Takeaways Checklist */}
            {article.keyTakeaways && article.keyTakeaways.length > 0 && (
              <div className="mt-6 rounded-2xl border border-[#cfead2] bg-[#EFFDF0]/45 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1a3d1a]">
                  Key Takeaways
                </p>
                <ul className="mt-3 space-y-2">
                  {article.keyTakeaways.map((k) => (
                    <li key={k} className="flex items-start gap-2.5 text-sm text-[#1f2937]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a3d1a]" />
                      <span>{k}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </header>

          {/* Jump-Link Table of Contents */}
          {tocItems.length > 0 && (
            <nav
              aria-label="Table of contents"
              className="mt-6 rounded-3xl border border-[#cfead2] bg-white p-5 sm:p-6"
            >
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1a3d1a]">
                <ListOrdered className="h-4 w-4 text-[#E86A10]" />
                In This Guide
              </p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {tocItems.map((t, i) => (
                  <li key={t.id}>
                    <a
                      href={`#${t.id}`}
                      className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#374151] hover:text-[#E86A10] transition-colors"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EFFDF0] text-[10px] font-bold text-[#1a3d1a]">
                        {i + 1}
                      </span>
                      <span className="line-clamp-1">{t.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* ABOVE-THE-FOLD COMPARISON TABLE (Transactional Pages) */}
          {isTransactional && article.comparisonTable && article.comparisonTable.length > 0 && (
            <section
              id="quick-comparison"
              className="mt-8 rounded-3xl border border-[#cfead2] bg-white p-5 sm:p-7 scroll-mt-24"
            >
              <h2 className="font-display text-2xl sm:text-3xl text-[#1a3d1a]">
                Quick Spec Comparison: Top Real Amazon Models
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#1a3d1a] bg-[#EFFDF0] text-[#1a3d1a]">
                      <th className="px-3.5 py-3 font-bold">Brand &amp; Model</th>
                      <th className="px-3.5 py-3 font-bold">Best For</th>
                      <th className="px-3.5 py-3 font-bold">Key Spec</th>
                      <th className="px-3.5 py-3 font-bold">Price Tier</th>
                      <th className="px-3.5 py-3 font-bold">Verdict</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFFDF0]">
                    {article.comparisonTable.map((row) => (
                      <tr key={row.model} className="hover:bg-[#EFFDF0]/45">
                        <td className="px-3.5 py-3 font-bold text-[#1a3d1a]">{row.model}</td>
                        <td className="px-3.5 py-3 text-[#374151]">{row.bestFor}</td>
                        <td className="px-3.5 py-3 font-medium text-[#1a3d1a]">{row.keySpec}</td>
                        <td className="px-3.5 py-3 font-semibold text-[#E86A10] tabular-nums">
                          {row.priceTier}
                        </td>
                        <td className="px-3.5 py-3 text-[#4b5563]">{row.verdict}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TRANSACTIONAL DEEP MODEL REVIEWS */}
          {isTransactional && article.modelReviews && article.modelReviews.length > 0 && (
            <section id="model-reviews" className="mt-10 scroll-mt-24">
              <h2 className="font-display text-2xl sm:text-4xl text-[#1a3d1a]">
                Detailed Brand &amp; Model Reviews
              </h2>
              <TransactionalProductCards reviews={article.modelReviews} />
            </section>
          )}

          {/* STRUCTURED DATA TABLE (Informational & Technical Pages) */}
          {article.dataTable && article.dataTable.rows.length > 0 && (
            <section className="mt-8 rounded-3xl border border-[#cfead2] bg-white p-5 sm:p-7">
              <h2 className="font-display text-2xl text-[#1a3d1a]">
                {article.dataTable.caption}
              </h2>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b-2 border-[#1a3d1a] bg-[#EFFDF0] text-[#1a3d1a]">
                      {article.dataTable.headers.map((h) => (
                        <th key={h} className="px-3.5 py-3 font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFFDF0]">
                    {article.dataTable.rows.map((r, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[#EFFDF0]/45">
                        {r.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-3.5 py-3 ${
                              cIdx === 0
                                ? "font-bold text-[#1a3d1a]"
                                : "text-[#374151]"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* MAIN ARTICLE SECTIONS */}
          <div className="mt-8 space-y-8">
            {(article.sections || []).map((sec, idx) => (
              <section
                key={sec.id}
                id={sec.id}
                className="rounded-3xl border border-[#cfead2] bg-white p-6 sm:p-8 scroll-mt-24"
              >
                <h2 className="font-display text-2xl sm:text-3xl text-[#1a3d1a] leading-snug">
                  {sec.heading}
                </h2>
                <div className="mt-4 space-y-4 text-sm sm:text-[15.5px] leading-[1.75] text-[#27313d]">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-5 space-y-2.5 rounded-2xl bg-[#EFFDF0]/55 p-5">
                    {sec.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 text-sm text-[#1f2937]">
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E86A10]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.proTip && (
                  <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#B6ECC0] bg-[#EFFDF0] p-4 text-xs sm:text-sm text-[#1a3d1a]">
                    <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#E86A10]" />
                    <div>
                      <strong className="uppercase tracking-wider text-[11px] text-[#E86A10] block">
                        Groomer Budget Tip
                      </strong>
                      <p className="mt-0.5 leading-relaxed">{sec.proTip}</p>
                    </div>
                  </div>
                )}

                {/* Inject contextual Amazon Recommendation Box mid-article on Informational pages */}
                {!isTransactional && idx === 1 && (
                  <AmazonAffiliateBox
                    cluster={article.cluster}
                    contextModels={article.amazonBrandsModels}
                    heading="Recommended Amazon Tools for This Routine"
                  />
                )}
              </section>
            ))}
          </div>

          {/* BUYING GUIDE SECTION (Transactional Pages) */}
          {isTransactional && article.buyingGuide && (
            <section
              id="buying-guide"
              className="mt-8 rounded-3xl border border-[#cfead2] bg-white p-6 sm:p-8 scroll-mt-24"
            >
              <h2 className="font-display text-2xl sm:text-3xl text-[#1a3d1a]">
                {article.buyingGuide.heading}
              </h2>
              <div className="mt-4 space-y-4 text-sm sm:text-[15.5px] leading-[1.75] text-[#27313d]">
                {article.buyingGuide.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {article.buyingGuide.bullets.length > 0 && (
                <ul className="mt-5 space-y-2.5">
                  {article.buyingGuide.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#1f2937]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1a3d1a]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          )}

          {/* Ensure contextual Amazon Box also renders on Transactional bottom or short Informational */}
          {(isTransactional || (article.sections || []).length < 2) && (
            <AmazonAffiliateBox
              cluster={article.cluster}
              contextModels={article.amazonBrandsModels}
              heading={
                isTransactional
                  ? "Quick Amazon Store Links for All Compared Models"
                  : "Recommended Amazon Tools Mentioned in This Guide"
              }
            />
          )}

          {/* CALCULATOR CALLOUT */}
          <div className="my-8 flex flex-col items-start justify-between gap-4 rounded-3xl bg-[#1a3d1a] p-6 sm:p-8 text-white sm:flex-row sm:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B6ECC0]">
                <Calculator className="h-4 w-4" />
                Run Your Own Numbers
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl text-white">
                Check Your Breed&apos;s Exact DIY Break-Even Month
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-white/75">
                Plug your dog&apos;s weight, coat complexity, and US city tier into our free interactive grooming budget calculator.
              </p>
            </div>
            <Link
              href="/#calculator"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#E86A10] px-6 py-3 text-sm font-bold text-white hover:bg-[#d45e0d] transition-colors"
            >
              <span>Open Calculator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* FAQs */}
          {article.faqs && article.faqs.length > 0 && (
            <section
              id="faqs"
              className="mt-8 rounded-3xl border border-[#cfead2] bg-white p-6 sm:p-8 scroll-mt-24"
            >
              <h2 className="font-display text-2xl sm:text-3xl text-[#1a3d1a]">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 space-y-3">
                {article.faqs.map((f) => (
                  <details
                    key={f.question}
                    className="group rounded-2xl border border-[#cfead2] bg-[#EFFDF0]/45 p-4"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-bold text-[#1a3d1a]">
                      <span>{f.question}</span>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#1a3d1a] group-open:rotate-45 group-open:bg-[#E86A10] group-open:text-white transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-[#374151]">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Editorial Author & E-E-A-T Trust Box */}
          <aside className="mt-8 flex flex-col justify-between gap-4 rounded-3xl border border-[#cfead2] bg-white p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1a3d1a] text-[#B6ECC0]">
                <ShieldCheck className="h-6 w-6" />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#E86A10]">
                  Reviewed by {article.author || "DogGroomingBudget Editorial Team"}
                </p>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4b5563]">
                  Specs, dilution ratios, and US salon pricing ranges are independently researched for accuracy. Read our{" "}
                  <Link href="/about/" className="font-semibold text-[#1a3d1a] underline">
                    Editorial Methodology
                  </Link>{" "}
                  or ask our AI advisor about your specific dog.
                </p>
              </div>
            </div>
            <OpenChatButton label="Ask Advisor" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#1a3d1a] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#2a5a2a] cursor-pointer" />
          </aside>
        </div>

        {/* Dynamic Anti-Orphan Related Guides (Filtered strictly by isArticlePublished) */}
        {related.length > 0 && (
          <section className="mx-auto mt-14 max-w-6xl border-t border-[#cfead2] pt-12">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
                  Keep Reading
                </p>
                <h2 className="mt-1 font-display text-2xl sm:text-4xl text-[#1a3d1a]">
                  Related Guides in {clusterDef?.shortName || article.cluster}
                </h2>
              </div>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#1a3d1a] underline hover:text-[#E86A10]"
              >
                View full hub →
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ArticleCard key={r.slug} article={r} showImage={false} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
