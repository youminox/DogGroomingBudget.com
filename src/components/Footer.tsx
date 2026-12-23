import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#1a3d1a]/15 bg-[#1a3d1a] text-white">
      <div className="wrap py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.9fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E86A10] text-white font-bold">
                🐾
              </span>
              <span className="font-display text-2xl text-white">DogGroomingBudget</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              Independent US dog grooming cost benchmarks, breed-specific coat schedules, and hands-on comparisons of Amazon clippers, high-velocity dryers, tables, and shampoos.
            </p>
            <p className="mt-4 rounded-2xl border border-white/15 bg-white/5 p-3.5 text-xs leading-relaxed text-white/75">
              <strong className="text-[#B6ECC0]">Amazon Associates Disclosure:</strong> As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases at no additional cost to you.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#B6ECC0]">
              Equipment Guides
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {CLUSTERS.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}/`} className="hover:text-[#B6ECC0] transition-colors">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#B6ECC0]">
              Coat Care & Budgets
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {CLUSTERS.slice(4).map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}/`} className="hover:text-[#B6ECC0] transition-colors">
                    {c.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#calculator" className="text-[#E86A10] font-semibold hover:underline">
                  Interactive Cost Calculator →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[#B6ECC0]">
              Trust & Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link href="/carlos-eden-lingan-borja/" className="hover:text-[#B6ECC0] transition-colors">
                  Website Ownership
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-[#B6ECC0] transition-colors">
                  About & Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-[#B6ECC0] transition-colors">
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-[#B6ECC0] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-[#B6ECC0] transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal-notice/" className="hover:text-[#B6ECC0] transition-colors">
                  Legal Notice & Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="text-white/90">
              This website is owned by{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-semibold text-[#B6ECC0] underline decoration-[#B6ECC0]/50 underline-offset-4 hover:text-white"
              >
                CARLOS EDEN LINGAN BORJA
              </Link>
              .
            </p>
            <p className="text-white/60">
              © {new Date().getFullYear()} {SITE_DOMAIN} ({LEGAL_OWNER.location}) · Contact:{" "}
              <a href="mailto:info@charlielingan.com" className="underline hover:text-white">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>
          <p className="text-white/65">Informational & equipment research only — consult a licensed veterinarian for medical skin issues.</p>
        </div>
      </div>
    </footer>
  );
}
