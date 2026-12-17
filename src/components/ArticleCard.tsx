import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { ArticleCardDTO } from "@/lib/articles";
import { CLUSTER_MAP } from "@/lib/site";

export default function ArticleCard({
  article,
  showImage = false,
}: {
  article: ArticleCardDTO;
  showImage?: boolean;
}) {
  const clusterDef = CLUSTER_MAP[article.cluster];
  const hasRealImage = showImage && Boolean(article.heroImage);

  return (
    <Link
      href={`/${article.slug}/`}
      className="card-spot group flex h-full flex-col overflow-hidden rounded-3xl border border-[#cfead2] bg-white shadow-xs hover:border-[#1a3d1a]/40 hover:shadow-md"
    >
      {hasRealImage && article.heroImage && (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFFDF0]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.heroImage}
            alt={article.heroAlt || article.title}
            width={960}
            height={540}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 rounded-full bg-[#1a3d1a]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#B6ECC0] backdrop-blur-xs">
            {clusterDef?.shortName || article.cluster}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
          <span
            className={`rounded-full px-2.5 py-0.5 uppercase tracking-wider ${
              article.type === "transactional"
                ? "bg-[#E86A10]/12 text-[#E86A10]"
                : "bg-[#B6ECC0]/70 text-[#1a3d1a]"
            }`}
          >
            {article.type === "transactional" ? "Gear Buying Guide" : "Cost & Care Guide"}
          </span>
          <span className="inline-flex items-center gap-1 text-[#6b7280]">
            <Clock className="h-3 w-3" />
            {article.readTimeMinutes} min
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl sm:text-2xl leading-snug text-[#1a3d1a] group-hover:text-[#E86A10] transition-colors">
          {article.title}
        </h3>

        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#4b5563] line-clamp-3">
          {article.metaDescription}
        </p>

        {article.primaryModels && article.primaryModels.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {article.primaryModels.slice(0, 2).map((m) => (
              <span
                key={m}
                className="rounded-lg bg-[#EFFDF0] px-2 py-0.5 text-[10px] font-semibold text-[#1a3d1a] line-clamp-1 max-w-full"
              >
                {m}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between text-xs font-bold text-[#1a3d1a]">
          <span>{article.type === "transactional" ? "Compare Models" : "Read Full Guide"}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EFFDF0] text-[#1a3d1a] group-hover:bg-[#E86A10] group-hover:text-white transition-colors">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
