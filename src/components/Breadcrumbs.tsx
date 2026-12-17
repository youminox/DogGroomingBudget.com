import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface CrumbItem {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ items }: { items: CrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#4b5563]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#1a3d1a]/40 shrink-0" />}
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-[#1a3d1a] hover:underline transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#1a3d1a] font-semibold line-clamp-1">{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
