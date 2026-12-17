"use client";

import { useEffect, useState } from "react";
import { Check, ExternalLink, ShoppingBag } from "lucide-react";
import {
  buildAmazonModelUrl,
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  getClusterRecommendations,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import type { ClusterSlug } from "@/lib/site";

export default function AmazonAffiliateBox({
  cluster,
  contextModels = [],
  heading = "Recommended Real Amazon Gear for This Guide",
}: {
  cluster: ClusterSlug;
  contextModels?: string[];
  heading?: string;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const catalogPicks = getClusterRecommendations(cluster, 2);

  return (
    <aside className="my-8 rounded-3xl border border-[#cfead2] bg-gradient-to-br from-[#EFFDF0] via-white to-[#E2F8E5]/60 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#cfead2] pb-3.5">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E86A10] text-white">
            <ShoppingBag className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#E86A10]">
              Verified Amazon Picks ({region === "ES" ? "Amazon.es" : "Amazon.com"})
            </p>
            <h3 className="text-base font-bold text-[#1a3d1a]">{heading}</h3>
          </div>
        </div>
        <span className="rounded-full bg-[#1a3d1a]/8 px-3 py-1 text-[11px] font-semibold text-[#1a3d1a]">
          Affiliate Links · No Extra Cost
        </span>
      </div>

      {/* Exact contextual models named in the article */}
      {contextModels.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {contextModels.slice(0, 4).map((m) => (
            <a
              key={m}
              href={buildAmazonModelUrl(m, region)}
              target="_blank"
              rel="nofollow sponsored"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#1a3d1a]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1a3d1a] hover:border-[#E86A10] hover:text-[#E86A10] transition-colors"
            >
              <span>{m}</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>
          ))}
        </div>
      )}

      {/* Curated Detailed Cluster Cards */}
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {catalogPicks.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#cfead2] bg-white p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#B6ECC0]/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1a3d1a]">
                  {item.badge}
                </span>
                <span className="text-xs font-bold text-[#1a3d1a] tabular-nums">
                  {item.priceRange}
                </span>
              </div>
              <h4 className="mt-2 text-sm font-bold text-[#1a3d1a] leading-snug">
                {item.title}
              </h4>
              <p className="mt-1 text-xs text-[#4b5563] leading-relaxed">{item.subtitle}</p>
              <ul className="mt-3 space-y-1">
                {item.features.slice(0, 2).map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-xs text-[#374151]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1a3d1a]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildAmazonSearchUrl(item.queryUS, item.queryES, region)}
              target="_blank"
              rel="nofollow sponsored"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E86A10] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#d45e0d] transition-colors"
            >
              <span>{item.ctaLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        ))}
      </div>
    </aside>
  );
}
