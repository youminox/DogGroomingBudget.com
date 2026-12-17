"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Calculator,
  Menu,
  X,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import type { SearchIndexDTO } from "@/lib/articles";

const NAV_LINKS = [
  { label: "Calculator", href: "/#calculator" },
  { label: "Clippers", href: "/category/clippers-and-blades/" },
  { label: "Dryers & Vacuums", href: "/category/dryers-and-vacuums/" },
  { label: "Tables & Tubs", href: "/category/tables-and-bathing-stations/" },
  { label: "Brushes & Shampoos", href: "/category/brushes-shears-and-deshedding/" },
  { label: "Breed Costs", href: "/category/breed-grooming-budgets/" },
];

export default function Header({
  searchableArticles = [],
}: {
  searchableArticles?: SearchIndexDTO[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchableArticles.slice(0, 6);
    return searchableArticles
      .filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.slug.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [query, searchableArticles]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#cfead2]/80 bg-[#EFFDF0]/92 backdrop-blur-md">
        <div className="wrap flex h-18 items-center justify-between gap-4">
          {/* CozyPaws-inspired Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E86A10] text-white shadow-sm group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 28 28" className="h-6 w-6 fill-current" aria-hidden>
                <circle cx="8" cy="10" r="2.6" />
                <circle cx="14" cy="7.5" r="2.6" />
                <circle cx="20" cy="10" r="2.6" />
                <circle cx="23" cy="15.5" r="2.2" />
                <path d="M14 12.5c-4.1 0-7.2 3.1-7.2 6.4 0 2.1 1.6 3.6 3.7 3.6 1.4 0 2.4-.5 3.5-.5s2.1.5 3.5.5c2.1 0 3.7-1.5 3.7-3.6 0-3.3-3.1-6.4-7.2-6.4z" />
              </svg>
            </span>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl sm:text-2xl tracking-tight text-[#1a3d1a]">
                DogGroomingBudget
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4b5563]">
                US Salon vs. DIY Guide
              </span>
            </div>
          </Link>

          {/* Center Nav (Desktop) */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-[#4b5563] hover:text-[#1a3d1a] transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CozyPaws Utility Cluster */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search guides and gear"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a3d1a]/15 bg-white/80 text-[#1a3d1a] hover:border-[#1a3d1a] transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/#calculator"
              aria-label="Open Grooming Budget Calculator"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#E86A10] text-white shadow-sm hover:bg-[#d45e0d] transition-colors"
              title="Calculate DIY Grooming Savings"
            >
              <Calculator className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#EFFDF0] bg-[#1a3d1a] text-[9px] font-bold text-white">
                $
              </span>
            </Link>

            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT))}
              aria-label="Open AI Grooming Advisor"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#1a3d1a] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2a5a2a] transition-colors cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#B6ECC0]" />
              <span>Ask AI</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1a3d1a]/15 bg-white text-[#1a3d1a] lg:hidden cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#cfead2] bg-[#EFFDF0] px-5 py-4 lg:hidden">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#1a3d1a] py-1"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/category/shampoos-and-coat-care/"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-[#1a3d1a] py-1"
              >
                Shampoos & Coat Care
              </Link>
              <Link
                href="/category/nails-ears-and-hygiene/"
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-[#1a3d1a] py-1"
              >
                Nails, Ears & Hygiene
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Lightweight Published-Only Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#1a3d1a]/45 p-4 pt-20 backdrop-blur-xs"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[#cfead2] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#cfead2] px-5 py-4">
              <Search className="h-5 w-5 text-[#1a3d1a]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search breeds (Goldendoodle, Husky) or gear (Andis AGC2, Flying Pig)..."
                className="flex-1 bg-transparent text-sm text-[#111827] placeholder:text-[#6b7280] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-full p-1 text-[#4b5563] hover:bg-[#EFFDF0] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[60vh] divide-y divide-[#EFFDF0] overflow-y-auto p-2">
              {matches.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-[#4b5563]">
                  No published guides matched &ldquo;{query}&rdquo;. Try searching a breed or brand like Wahl, Andis, Shelandy, or Neakasa.
                </p>
              ) : (
                matches.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/${item.slug}/`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-start justify-between gap-3 rounded-2xl px-4 py-3 hover:bg-[#EFFDF0] transition-colors"
                  >
                    <div>
                      <span className="inline-block rounded-full bg-[#B6ECC0]/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1a3d1a]">
                        {item.type === "transactional" ? "Gear Comparison" : "Budget & Care Guide"}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[#1a3d1a]">{item.title}</p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#E86A10]" />
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
