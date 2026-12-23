import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Website Owner & Editorial Director",
  description:
    "Official ownership and E-E-A-T transparency profile for DogGroomingBudget.com, owned by CARLOS EDEN LINGAN BORJA (Charlie Lingan). Mission, business trajectory, and verified editorial contact.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL,
    siteName: SITE_DOMAIN,
    title: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of DogGroomingBudget.com",
    description:
      "Meet the legal owner and editorial director behind DogGroomingBudget.com, our dog grooming cost calculator, and independent DIY home grooming equipment research.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${CANONICAL}#profilepage`,
  url: CANONICAL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of DogGroomingBudget.com",
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  mainEntity: {
    "@type": "Person",
    "@id": `${SITE_URL}/#owner`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director",
    description:
      "Digital entrepreneur and publisher behind consumer-focused cost calculators and practical buying guides including DogGroomingBudget.com.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="wrap py-10 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <div className="mx-auto max-w-5xl space-y-8">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Carlos Eden Lingan Borja" },
          ]}
        />

        {/* Layout Variant 2: Warm Forest Editorial Header Card */}
        <section className="relative overflow-hidden rounded-3xl bg-[#1a3d1a] p-7 text-white shadow-lg sm:p-11">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#B6ECC0]/15 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[#E86A10]/20 blur-3xl"
            aria-hidden
          />
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#B6ECC0]/30 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#B6ECC0]">
              Official Ownership &amp; E-E-A-T Disclosure
            </span>
            <h1 className="mt-4 font-display text-3xl leading-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <p className="mt-2 text-lg font-semibold text-[#B6ECC0] sm:text-xl">
              Better known as Charlie Lingan
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
              Founder, legal owner, and editorial director of{" "}
              <strong className="text-white">{SITE_DOMAIN}</strong>. This page
              provides clear, verifiable accountability for dog owners,{" "}
              <strong className="text-white">Google AdSense</strong>, the{" "}
              <strong className="text-white">
                Amazon Associates Operating Agreement
              </strong>
              , and Google&apos;s{" "}
              <strong className="text-white">E-E-A-T</strong> content quality
              standards.
            </p>
          </div>

          <div className="relative mt-7 grid gap-3 border-t border-white/15 pt-6 text-xs sm:grid-cols-3">
            <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
              <span className="block font-bold uppercase tracking-wider text-[#B6ECC0]">
                Legal Publisher
              </span>
              <span className="mt-1 block text-sm font-semibold text-white">
                CARLOS EDEN LINGAN BORJA
              </span>
            </div>
            <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
              <span className="block font-bold uppercase tracking-wider text-[#B6ECC0]">
                Editorial Base
              </span>
              <span className="mt-1 block text-sm font-semibold text-white">
                {LEGAL_OWNER.location}
              </span>
            </div>
            <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
              <span className="block font-bold uppercase tracking-wider text-[#B6ECC0]">
                Verified Email
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block text-sm font-semibold text-white underline decoration-[#B6ECC0]/60 underline-offset-4 hover:text-[#B6ECC0]"
              >
                info@charlielingan.com
              </a>
            </div>
          </div>
        </section>

        {/* Section 1: Authentic Niche Purpose */}
        <section className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
            Why We Built {SITE_DOMAIN}
          </p>
          <h2 className="mt-2 font-display text-2xl text-[#1a3d1a] sm:text-3xl">
            Honest Dog Grooming Cost Math &amp; Practical Home-Kit Research
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#374151] sm:text-base">
            <p>
              Professional dog grooming bills across the United States have
              climbed steeply—especially for high-maintenance coats like
              Goldendoodles, Poodles, Shih Tzus, Golden Retrievers, and heavy
              double-coated Huskies. Between base salon appointments, 15%–20%
              tipping, mobile van convenience fees, and unexpected dematting
              surcharges, many families spend{" "}
              <strong>$600 to $1,500+ per year</strong> without realizing where
              their budget goes.
            </p>
            <p>
              <strong>{SITE_DOMAIN}</strong> was created to give pet owners
              clear numbers before they book another visit or buy an
              underpowered trimmer. Our interactive budget calculator,
              breed-specific coat schedules, and technical equipment comparisons
              help readers evaluate real motor speeds, detachable A5 blades,
              high-velocity dryers, sturdy tables, and diluted gallon shampoo
              economics—so they can confidently choose full salon care, a smart
              hybrid routine, or reliable DIY grooming at home while keeping
              their dog comfortable and safe.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <p className="font-display text-lg text-[#1a3d1a]">
                Breed-Level Budgets
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                Realistic 4-to-12-week salon cost projections tailored by coat
                density, size, and regional US pricing tiers.
              </p>
            </div>
            <div className="rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <p className="font-display text-lg text-[#1a3d1a]">
                Break-Even Clarity
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                Side-by-side ROI math showing how many skipped salon visits it
                takes for durable clippers and dryers to pay for themselves.
              </p>
            </div>
            <div className="rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <p className="font-display text-lg text-[#1a3d1a]">
                Coat-Safe Guidance
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                Honest warnings on heat buildup, canine skin pH, and double-coat
                preservation so cost savings never harm pet wellbeing.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Owner Identity + Business Trajectory Split */}
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
              Ownership &amp; Editorial Standards
            </p>
            <h2 className="mt-2 font-display text-2xl text-[#1a3d1a]">
              Clear Accountability Behind Every Guide
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#374151] sm:text-base">
              <p>
                <strong>doggroomingbudget.com</strong> is wholly owned and
                managed by{" "}
                <strong>
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                , who serves as founder, legal owner, and editorial director of
                the publication.
              </p>
              <p>
                Every cost benchmark, equipment comparison, and disclosure is
                maintained with strict separation between editorial conclusions
                and monetization. We clearly identify affiliate participation
                in accordance with the{" "}
                <strong>Amazon Associates Operating Agreement</strong>, uphold
                publisher transparency required by{" "}
                <strong>Google AdSense</strong>, and follow Google{" "}
                <strong>E-E-A-T</strong> principles so readers always know who
                stands behind the recommendations.
              </p>
            </div>
          </article>

          <article className="rounded-3xl border border-[#1a3d1a] bg-[#1a3d1a] p-7 text-white sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B6ECC0]">
              Business Trajectory
            </p>
            <h2 className="mt-2 font-display text-2xl text-white">
              Digital Entrepreneur &amp; Builder of Established Brands
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-white/80 sm:text-base">
              {SITE_DOMAIN} reflects the practical, numbers-first approach of{" "}
              <strong className="text-white">Charlie Lingan</strong> as a
              digital entrepreneur and builder of established commercial
              projects. His business trajectory includes recognized brands and
              operating ventures such as{" "}
              <strong className="text-[#B6ECC0]">You Minox</strong>,{" "}
              <strong className="text-[#B6ECC0]">Venzzio</strong>, and{" "}
              <strong className="text-[#B6ECC0]">Proflimsa</strong>.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-2.5 py-3.5">
                <span className="block font-display text-base text-white">
                  You Minox
                </span>
                <span className="mt-1 block text-[11px] text-[#B6ECC0]">
                  Digital Ventures
                </span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-2.5 py-3.5">
                <span className="block font-display text-base text-white">
                  Venzzio
                </span>
                <span className="mt-1 block text-[11px] text-[#B6ECC0]">
                  Brand Building
                </span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-2.5 py-3.5">
                <span className="block font-display text-base text-white">
                  Proflimsa
                </span>
                <span className="mt-1 block text-[11px] text-[#B6ECC0]">
                  Business Operations
                </span>
              </div>
            </div>
          </article>
        </div>

        {/* Section 3: Single External Dofollow Link + Direct Official Contact */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-3xl border border-[#cfead2] bg-[#E2F8E5] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1a3d1a]">
              Publisher Portfolio
            </p>
            <h2 className="mt-2 font-display text-2xl text-[#1a3d1a]">
              Learn More About the Founder
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#1f2937] sm:text-base">
              Beyond dog grooming economics and DIY tool benchmarking, Carlos
              Eden Lingan Borja develops consumer-focused web properties,
              calculators, and independent review platforms across multiple
              everyday niches. Readers, partners, and reviewers who want to
              explore his broader background and active digital projects can
              visit the{" "}
              <a
                href="https://charlielingan.com"
                className="font-bold text-[#1a3d1a] underline decoration-[#E86A10] decoration-2 underline-offset-4 hover:text-[#E86A10]"
              >
                official website of Charlie Lingan
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
              <Link
                href="/about/"
                className="rounded-full bg-white px-3.5 py-1.5 text-[#1a3d1a] border border-[#cfead2] hover:border-[#1a3d1a]"
              >
                About &amp; Methodology
              </Link>
              <Link
                href="/affiliate-disclosure/"
                className="rounded-full bg-white px-3.5 py-1.5 text-[#1a3d1a] border border-[#cfead2] hover:border-[#1a3d1a]"
              >
                Affiliate Disclosure
              </Link>
              <Link
                href="/legal-notice/"
                className="rounded-full bg-white px-3.5 py-1.5 text-[#1a3d1a] border border-[#cfead2] hover:border-[#1a3d1a]"
              >
                Legal Notice
              </Link>
              <Link
                href="/#calculator"
                className="rounded-full bg-[#E86A10] px-3.5 py-1.5 text-white hover:bg-[#d45e0d]"
              >
                Grooming Cost Calculator →
              </Link>
            </div>
          </article>

          <article className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
              Direct Official Contact
            </p>
            <h2 className="mt-2 font-display text-2xl text-[#1a3d1a]">
              Questions, Corrections &amp; Inquiries
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#374151]">
              Have a question about a breed budget, spotted an outdated clipper
              spec or salon rate, or want to discuss an editorial or commercial
              inquiry regarding <strong>{SITE_DOMAIN}</strong>? Reach out
              directly:
            </p>
            <div className="mt-4 rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4b5563]">
                Official Email Address
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block text-base font-bold text-[#1a3d1a] underline decoration-[#E86A10]/60 underline-offset-4 hover:text-[#E86A10]"
              >
                info@charlielingan.com
              </a>
            </div>
            <p className="mt-3 text-xs text-[#6b7280]">
              Every message is reviewed by our editorial desk for factual
              updates, partnership requests, and compliance questions.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
