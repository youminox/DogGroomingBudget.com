import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title:
    "Carlos Eden Lingan Borja (Charlie Lingan) — Owner & Publisher of DogGroomingBudget.com",
  description:
    "Official ownership disclosure and E-E-A-T publisher profile for DogGroomingBudget.com, owned by CARLOS EDEN LINGAN BORJA (Charlie Lingan), covering US dog grooming cost benchmarks, business background, and direct contact.",
  alternates: { canonical: CANONICAL },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: CANONICAL,
    siteName: SITE_DOMAIN,
    title:
      "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of DogGroomingBudget.com",
    description:
      "Verified owner profile for DogGroomingBudget.com, detailing editorial responsibility for US dog grooming calculators, DIY clipper research, and commercial transparency.",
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
      "Digital entrepreneur and publisher directing DogGroomingBudget.com, an independent US dog grooming cost calculator and home coat-care equipment guide.",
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
              DogGroomingBudget.com · Publisher Accountability
            </span>
            <h1 className="mt-4 font-display text-3xl leading-tight text-white sm:text-5xl">
              CARLOS EDEN LINGAN BORJA
            </h1>
            <div className="mt-2 text-lg font-semibold text-[#B6ECC0] sm:text-xl">
              Better known as Charlie Lingan — Owner of {SITE_DOMAIN}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
              This disclosure confirms that{" "}
              <strong className="text-white">doggroomingbudget.com</strong> is
              founded, legally owned, and editorially directed by{" "}
              <strong className="text-white">
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . Every grooming cost guide, breed budget worksheet, and home
              equipment breakdown is published in full alignment with{" "}
              <strong className="text-white">Google AdSense</strong> publisher
              transparency, the{" "}
              <strong className="text-white">
                Amazon Associates Operating Agreement
              </strong>
              , and Google&apos;s{" "}
              <strong className="text-white">E-E-A-T</strong> quality framework.
            </p>
          </div>

          <div className="relative mt-7 grid gap-3 border-t border-white/15 pt-6 text-xs sm:grid-cols-3">
            <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
              <span className="block font-bold uppercase tracking-wider text-[#B6ECC0]">
                Legal Owner
              </span>
              <span className="mt-1 block text-sm font-semibold text-white">
                CARLOS EDEN LINGAN BORJA
              </span>
            </div>
            <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
              <span className="block font-bold uppercase tracking-wider text-[#B6ECC0]">
                Operating Base
              </span>
              <span className="mt-1 block text-sm font-semibold text-white">
                {LEGAL_OWNER.location}
              </span>
            </div>
            <div className="rounded-2xl bg-white/[0.07] px-4 py-3">
              <span className="block font-bold uppercase tracking-wider text-[#B6ECC0]">
                Direct Editorial Desk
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
          <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
            Niche Purpose · Canine Grooming Economics
          </span>
          <h2 className="mt-2 font-display text-2xl text-[#1a3d1a] sm:text-3xl">
            Why DogGroomingBudget.com Breaks Down US Salon Bills &amp; Home
            Grooming Math
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#374151] sm:text-base">
            <p>
              Dog owners across the United States are routinely caught off guard
              when an innocent puppy trim turns into a recurring four-figure
              annual expense. Coat-intensive breeds such as Goldendoodles,
              Standard Poodles, Bichons, Shih Tzus, Golden Retrievers, and
              dense-coated Siberian Huskies frequently require appointments
              every four to eight weeks—and once salon base tiers, mobile van
              trip charges, 18%–20% tips, and surprise dematting fees stack up,
              annual outlays quickly land between{" "}
              <strong>$650 and $1,600 per dog</strong>.
            </p>
            <p>
              <strong>{SITE_DOMAIN}</strong> exists to replace guesswork with
              clear household math and hardware literacy. From our interactive
              annual grooming calculator to breed-by-breed coat calendars and
              technical comparisons of rotary A5 clippers, forced-air velocity
              dryers, sturdy grooming tables, and 16:1 or 32:1 shampoo gallon
              concentrates, every page helps pet parents weigh full-service
              salons against hybrid or DIY home setups—saving money without ever
              compromising canine skin safety or coat health.
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <div className="font-display text-lg text-[#1a3d1a]">
                Breed-Specific Schedules
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                Regional US salon ranges calibrated by coat curl, undercoat
                density, dog weight, and realistic 4-to-12-week visit intervals.
              </p>
            </div>
            <div className="rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <div className="font-display text-lg text-[#1a3d1a]">
                DIY Payback Worksheets
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                Transparent break-even timelines showing exactly how many
                avoided salon bookings cover a dependable clipper, dryer, and
                table stack.
              </p>
            </div>
            <div className="rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <div className="font-display text-lg text-[#1a3d1a]">
                Skin &amp; Coat Protection
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#4b5563]">
                Practical safeguards on blade temperature, canine pH-balanced
                washes, and double-coat preservation so home care stays gentle.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Owner Identity + Business Trajectory Split */}
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-8">
            <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
              Editorial Accountability
            </span>
            <h2 className="mt-2 font-display text-2xl text-[#1a3d1a]">
              Ownership &amp; Editorial Governance at DogGroomingBudget.com
            </h2>
            <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#374151] sm:text-base">
              <p>
                <strong>{SITE_DOMAIN}</strong> is independently owned and
                managed by{" "}
                <strong>
                  CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                </strong>
                , who holds direct legal responsibility and editorial oversight
                for every grooming calculator formula, breed profile, and gear
                comparison published on this domain.
              </p>
              <p>
                Our dog grooming recommendations follow strict editorial
                independence: affiliate links to Amazon clippers, dryers, or
                shampoos never dictate which model wins a category or how salon
                break-even figures are modeled. All commercial disclosures
                comply with the{" "}
                <strong>Amazon Associates Operating Agreement</strong>,{" "}
                <strong>Google AdSense</strong> content policies, and Google{" "}
                <strong>E-E-A-T</strong> transparency benchmarks.
              </p>
            </div>
          </article>

          <article className="rounded-3xl border border-[#1a3d1a] bg-[#1a3d1a] p-7 text-white sm:p-8">
            <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#B6ECC0]">
              Entrepreneurial Track Record
            </span>
            <h2 className="mt-2 font-display text-2xl text-white">
              Commercial Brand Trajectory Supporting DogGroomingBudget.com
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-white/80 sm:text-base">
              The structured cost-comparison methodology behind{" "}
              <strong className="text-white">{SITE_DOMAIN}</strong> draws from{" "}
              <strong className="text-white">Charlie Lingan&apos;s</strong>{" "}
              broader work as a digital entrepreneur and builder of established
              brands. Across his business career, he has developed and backed
              operating commercial projects including{" "}
              <strong className="text-[#B6ECC0]">You Minox</strong>,{" "}
              <strong className="text-[#B6ECC0]">Venzzio</strong>, and{" "}
              <strong className="text-[#B6ECC0]">Proflimsa</strong>—bringing
              operational discipline and real-world consumer scrutiny to every
              pet-care budgeting guide published here.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-2.5 py-3.5">
                <span className="block font-display text-base text-white">
                  You Minox
                </span>
                <span className="mt-1 block text-[11px] text-[#B6ECC0]">
                  Digital Publishing
                </span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-2.5 py-3.5">
                <span className="block font-display text-base text-white">
                  Venzzio
                </span>
                <span className="mt-1 block text-[11px] text-[#B6ECC0]">
                  Brand Architecture
                </span>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/[0.07] px-2.5 py-3.5">
                <span className="block font-display text-base text-white">
                  Proflimsa
                </span>
                <span className="mt-1 block text-[11px] text-[#B6ECC0]">
                  Commercial Operations
                </span>
              </div>
            </div>
          </article>
        </div>

        {/* Section 3: Single External Dofollow Link + Direct Official Contact */}
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <article className="rounded-3xl border border-[#cfead2] bg-[#E2F8E5] p-7 sm:p-8">
            <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#1a3d1a]">
              Founder Reference
            </span>
            <h2 className="mt-2 font-display text-2xl text-[#1a3d1a]">
              Exploring Charlie Lingan&apos;s Portfolio Beyond Dog Grooming
              Budgets
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-[#1f2937] sm:text-base">
              In addition to building breed grooming calculators and testing
              cost-per-bath economics at <strong>{SITE_DOMAIN}</strong>, Carlos
              Eden Lingan Borja oversees specialized consumer decision tools and
              independent review publications across practical household niches.
              Pet owners, editors, and compliance reviewers looking for his full
              biographical background and active ventures can visit the{" "}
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
            <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
              Verified Contact Channel
            </span>
            <h2 className="mt-2 font-display text-2xl text-[#1a3d1a]">
              Send Grooming Rate Updates, Corrections &amp; Inquiries for{" "}
              {SITE_DOMAIN}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#374151]">
              Want to flag a local US salon price shift, suggest a breed coat
              schedule, correct a clipper or velocity dryer specification, or
              discuss a commercial inquiry with the publisher of{" "}
              <strong>{SITE_DOMAIN}</strong>? Write directly to our official
              inbox:
            </p>
            <div className="mt-4 rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-4">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#4b5563]">
                Direct Owner &amp; Editorial Email
              </span>
              <a
                href="mailto:info@charlielingan.com"
                className="mt-1 inline-block text-base font-bold text-[#1a3d1a] underline decoration-[#E86A10]/60 underline-offset-4 hover:text-[#E86A10]"
              >
                info@charlielingan.com
              </a>
            </div>
            <p className="mt-3 text-xs text-[#6b7280]">
              Direct messages concerning DogGroomingBudget.com calculator data,
              factual revisions, legal notices, or brand collaborations are
              reviewed promptly by Carlos Eden Lingan Borja&apos;s editorial
              team.
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
