"use client";

import { useEffect, useState } from "react";
import { Check, X, ExternalLink, Award } from "lucide-react";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import type { TransactionalModelReview } from "@/lib/articles";

export default function TransactionalProductCards({
  reviews,
}: {
  reviews: TransactionalModelReview[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!reviews || reviews.length === 0) return null;

  return (
    <div className="space-y-6 my-8">
      {reviews.map((item, idx) => {
        const anchorId = `model-${idx + 1}-${item.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
        return (
          <article
            key={`${item.brand}-${item.model}-${idx}`}
            id={anchorId}
            className="card-spot rounded-3xl border border-[#cfead2] bg-white p-6 sm:p-7 shadow-xs scroll-mt-24"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFFDF0] pb-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B6ECC0] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#1a3d1a]">
                  <Award className="h-3.5 w-3.5 text-[#E86A10]" />
                  #{idx + 1} · {item.badge}
                </span>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl text-[#1a3d1a] leading-tight">
                  {item.brand} {item.model}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#E86A10]">
                  Best For: {item.bestFor}
                </p>
              </div>
              <div className="text-right">
                <span className="block text-[11px] uppercase tracking-wider text-[#6b7280]">
                  Typical US Price
                </span>
                <span className="font-display text-2xl text-[#1a3d1a] tabular-nums">
                  {item.priceRange}
                </span>
              </div>
            </div>

            {/* Key Specs Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {item.specs.map((sp) => (
                <span
                  key={sp}
                  className="rounded-xl border border-[#cfead2] bg-[#EFFDF0]/70 px-3 py-1 text-xs font-semibold text-[#1a3d1a]"
                >
                  {sp}
                </span>
              ))}
            </div>

            {/* Detailed Analysis & Direct Competitor Comparison */}
            <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#374151]">
              {item.summary}
            </p>
            <div className="mt-3 rounded-2xl bg-[#EFFDF0] border border-[#cfead2] px-4 py-3 text-xs sm:text-sm leading-relaxed text-[#1a3d1a]">
              <strong>Vs. Direct Competitors:</strong> {item.competitorNote}
            </div>

            {/* Pros & Cons */}
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#B6ECC0] bg-[#EFFDF0]/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[#1a3d1a]">
                  What We Like
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {item.pros.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-xs sm:text-sm text-[#1f2937]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1a3d1a]" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Trade-Offs to Watch
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {item.cons.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-xs sm:text-sm text-[#374151]">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-[#E86A10]" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Amazon CTA */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
              <span className="text-xs text-[#6b7280]">
                Store region detected: Amazon {region === "ES" ? "Spain (.es)" : "USA (.com)"}
              </span>
              <a
                href={buildAmazonSearchUrl(item.amazonQueryUS, item.amazonQueryES, region)}
                target="_blank"
                rel="nofollow sponsored"
                className="inline-flex items-center gap-2 rounded-full bg-[#E86A10] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#d45e0d] transition-colors"
              >
                <span>Check {item.brand} {item.model} on Amazon</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
