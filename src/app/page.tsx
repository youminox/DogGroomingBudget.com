import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Dog,
  Droplets,
  Scissors,
  ShieldCheck,
  Sparkles,
  Wind,
  Bath,
} from "lucide-react";
import Hero from "@/components/Hero";
import DogGroomingCalculator from "@/components/DogGroomingCalculator";
import ArticleCard from "@/components/ArticleCard";
import OpenChatButton from "@/components/OpenChatButton";
import JsonLd from "@/components/JsonLd";
import {
  getFeaturedVisualArticles,
  getPublishedArticlesByCluster,
  toArticleCardDTO,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Dog Grooming Cost Calculator & Home DIY Equipment Guides",
  description:
    "Calculate how much US dog grooming costs by breed, weight, and coat type—then compare real Amazon clippers, force dryers, tables, vacuums, and shampoos to maximize home DIY savings.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Dog Grooming Cost Calculator & DIY Gear Lab`,
    description:
      "Cut your dog's grooming bill in half with breed-specific salon cost tables, break-even math, and honest comparisons of real Amazon grooming gear.",
  },
};

const MARQUEE_ROW_1 = [
  "US Goldendoodle Avg: $110–$180/visit",
  "16:1 Gallon Shampoo = $0.38/bath",
  "A5 Detachable Blades (#10 · #7FC · #5FC · #4FC)",
  "High-Velocity Force Dryers (3.2–4.0+ HP)",
  "Mobile Grooming Surcharge: +30% to +50%",
  "Pro Home Kit Break-Even: 2.4 Salon Visits",
];

const MARQUEE_ROW_2 = [
  "Andis AGC2 & Pulse ZR II",
  "Wahl KM10+ & Bravura",
  "Flying Pig & Shelandy Dryers",
  "Neakasa P2 Pro & Oneisall Vacuums",
  "Chris Christensen Big G & Ice on Ice",
  "Booster Bath & Waterpik Pet Wand",
  "Dremel 7350-PET & Casfuy Grinders",
];

const HOME_FAQS = [
  {
    q: "How much does professional dog grooming cost per year in the United States?",
    a: "Most US dog owners spend between $400 and $1,600 per year depending on weight, coat complexity, and location. Short-coated breeds needing bath-and-brush visits every 6–8 weeks average $350–$550/year, while curly or double-coated breeds like Standard Goldendoodles, Poodles, and Huskies regularly reach $900–$1,800/year once 15%–20% tips and dematting or deshedding add-ons are included.",
  },
  {
    q: "How quickly does a home DIY dog grooming kit pay for itself?",
    a: "An essential bath, brush, and nail kit (~$90) typically breaks even after just 1 to 2 skipped salon visits. A pro salon-at-home setup (~$430 with an Andis AGC2 or Wahl KM10+, Shelandy/Flying Pig force dryer, folding table, and long-pin slicker) generally pays for itself by Groom #3 or #4—often within 4 to 5 months for a Doodle or multi-dog household.",
  },
  {
    q: "Do I have to do full haircuts at home to save money?",
    a: "No. Many busy dog owners use a Hybrid Grooming Schedule: booking a professional salon haircut every 10–12 weeks while handling intermediate baths, undercoat blowouts, eye/sanitary touch-ups, and nail grinding at home. That cuts annual salon spend by 40%–50% without ever learning full-body scissoring.",
  },
  {
    q: "Why shouldn't I buy a cheap $25 clipper for a Goldendoodle or matted coat?",
    a: "Budget clippers use lightweight plastic-geared motors and non-universal blades that stall, pull hair, and overheat within 10 minutes on dense curly wool coats. A universal A5 rotary or brushless clipper (like the Andis AGC2 or Wahl KM10+) accepts interchangeable steel/ceramic blades and stainless guard combs that last 10+ years.",
  },
  {
    q: "How does DogGroomingBudget.com test and choose Amazon products?",
    a: "We evaluate real manufacturer motor specs (SPM, brushless torque, HP/CFM airflow, decibels, steel grades, dilution ratios), salon groomer reliability data, and multi-year consumable upkeep costs (replacement blades, HEPA filters, sanding bands). We never publish fake ratings or anonymous model names.",
  },
];

function ClusterIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "scissors":
      return <Scissors className={className} />;
    case "wind":
      return <Wind className={className} />;
    case "bath":
      return <Bath className={className} />;
    case "sparkles":
      return <Sparkles className={className} />;
    case "droplets":
      return <Droplets className={className} />;
    case "shield":
      return <ShieldCheck className={className} />;
    case "dog":
      return <Dog className={className} />;
    default:
      return <Calculator className={className} />;
  }
}

export default function HomePage() {
  const visualArticles = getFeaturedVisualArticles().map(toArticleCardDTO);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_DOMAIN,
        description:
          "US dog grooming cost calculator, breed coat care schedules, and real Amazon grooming equipment comparisons.",
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
        },
        email: LEGAL_OWNER.email,
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* 1. CozyPaws-Inspired Hero Section */}
      <Hero />

      {/* 2. Dual-Track GPU Marquee Ribbon (prunex1.com retention effect) */}
      <div className="border-y border-[#cfead2] bg-white py-4 overflow-hidden">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-sm font-bold text-[#1a3d1a]"
              aria-hidden={k === 1}
            >
              {MARQUEE_ROW_1.map((t) => (
                <span key={t} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rounded-full bg-[#E86A10]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2.5" aria-hidden>
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#4b5563]"
            >
              {MARQUEE_ROW_2.map((t) => (
                <span key={t} className="inline-flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rotate-45 bg-[#1a3d1a]/45" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Flagship Interactive Dog Grooming Budget & DIY Break-Even Calculator */}
      <DogGroomingCalculator />

      {/* 4. MANDATORY HOME VISUAL PHOTO GALLERY (Strictly ONLY the 20 requiresImage:true transactional pillars) */}
      {visualArticles.length > 0 && (
        <section id="featured-gear" className="bg-white border-y border-[#cfead2] py-16 sm:py-22 scroll-mt-20">
          <div className="wrap">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end mb-10" data-reveal>
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E86A10]/12 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#E86A10]">
                  Visual Equipment Buying Guides
                </span>
                <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#1a3d1a] leading-tight">
                  Top-Tested Home Grooming Gear Comparisons
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[#4b5563]">
                  Every buying guide below benchmarks real Amazon brands and exact model specs—motor torque, CFM wind speed, blade compatibility, and multi-year upkeep—so you buy right once.
                </p>
              </div>
              <Link
                href="/category/clippers-and-blades/"
                className="inline-flex items-center gap-2 rounded-full border border-[#1a3d1a]/20 bg-[#EFFDF0] px-5 py-2.5 text-xs font-bold text-[#1a3d1a] hover:bg-[#1a3d1a] hover:text-white transition-colors shrink-0 w-fit"
              >
                <span>Browse All Categories</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {visualArticles.map((art, i) => (
                <div key={art.slug} data-reveal data-reveal-delay={String(i % 4)}>
                  <ArticleCard article={art} showImage />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Bento Grid of the 8 Semantic Category Hubs (prunex1.com spotlight design) */}
      <section className="wrap py-16 sm:py-22">
        <div className="mb-10 max-w-2xl" data-reveal>
          <span className="inline-flex rounded-full bg-[#B6ECC0] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1a3d1a]">
            Explore by Category Hub
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl text-[#1a3d1a] leading-tight">
            Everything Organized by Coat &amp; Gear Silo
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4b5563]">
            Dive into breed-specific annual cost tables, salon vs. mobile breakdowns, and head-to-head Amazon tool showdowns across all 8 hubs.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c, i) => {
            const activeCount = getPublishedArticlesByCluster(c.slug).length;
            const isHeroTile = i === 0;
            const isWide = i === 6 || i === 7;
            return (
              <Link
                key={c.slug}
                href={`/category/${c.slug}/`}
                data-reveal
                data-reveal-delay={String(i % 4)}
                className={`card-spot flex flex-col justify-between rounded-3xl border p-6 sm:p-7 ${
                  isHeroTile
                    ? "card-spot-dark border-transparent bg-[#1a3d1a] text-white md:col-span-2"
                    : isWide
                      ? "border-[#cfead2] bg-white lg:col-span-2"
                      : "border-[#cfead2] bg-white"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                        isHeroTile ? "bg-[#E86A10] text-white" : "bg-[#EFFDF0] text-[#1a3d1a]"
                      }`}
                    >
                      <ClusterIcon name={c.iconName} className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                        isHeroTile
                          ? "bg-white/12 text-[#B6ECC0]"
                          : "bg-[#B6ECC0]/60 text-[#1a3d1a]"
                      }`}
                    >
                      {activeCount} Live Guides · {c.heroStat}
                    </span>
                  </div>
                  <p
                    className={`mt-4 text-[11px] font-bold uppercase tracking-[0.14em] ${
                      isHeroTile ? "text-[#B6ECC0]" : "text-[#E86A10]"
                    }`}
                  >
                    {c.eyebrow}
                  </p>
                  <h3
                    className={`mt-1.5 font-display text-2xl leading-tight ${
                      isHeroTile ? "text-white sm:text-3xl" : "text-[#1a3d1a]"
                    }`}
                  >
                    {c.name}
                  </h3>
                  <p
                    className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                      isHeroTile ? "text-white/80" : "text-[#4b5563]"
                    }`}
                  >
                    {c.description}
                  </p>
                </div>
                <span
                  className={`mt-6 inline-flex items-center gap-1.5 text-xs font-bold ${
                    isHeroTile ? "text-[#B6ECC0]" : "text-[#1a3d1a]"
                  }`}
                >
                  <span>Explore {c.shortName}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. Deep Forest Green E-E-A-T Evaluation Methodology Section (prunex1.com contrast section) */}
      <section className="bg-[#1a3d1a] py-16 sm:py-22 text-white">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div data-reveal>
            <span className="inline-flex rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#B6ECC0]">
              Editorial Independence &amp; E-E-A-T
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl leading-tight text-white">
              How We Research US Grooming Rates &amp; Amazon Gear
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/80">
              Too many pet blogs recycle vague &ldquo;top 10&rdquo; lists without checking whether a clipper can actually pass through a curly Doodle coat or whether a dual-motor dryer will trip a standard 15-amp bathroom GFCI outlet.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 rounded-full bg-[#E86A10] px-6 py-3 text-sm font-semibold text-white hover:bg-[#d45e0d] transition-colors"
              >
                <span>Read Our Full Methodology</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <OpenChatButton
                label="Ask About Your Dog's Breed"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2" data-reveal data-reveal-delay="1">
            {[
              [
                "Real Specs, Zero Fluff",
                "We verify exact strokes per minute (SPM), motor type, amp draw, CFM/FPM airflow, weight, and universal A5 blade compatibility.",
              ],
              [
                "True Total Cost of Ownership",
                "We factor in blade sharpening ($10–$14), 16:1 shampoo dilution math, HEPA vacuum filters, and sanding bands—not just box price.",
              ],
              [
                "Coat-Biology Safety First",
                "We never recommend shaving healthy double coats or pushing skip-tooth blades on beginners. Humanity over vanity comes first.",
              ],
              [
                "Transparent Affiliate Model",
                "No brand pays for placement. Outbound Amazon links carry rel='nofollow sponsored' and never increase the price you pay.",
              ],
            ].map(([title, body]) => (
              <div
                key={title}
                className="rounded-3xl border border-white/12 bg-white/6 p-5 backdrop-blur-xs"
              >
                <CheckCircle2 className="h-5 w-5 text-[#B6ECC0]" />
                <h3 className="mt-3 text-base font-bold text-white">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/75">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Smooth Accordion FAQs + AI Advisor CTA */}
      <section className="wrap py-16 sm:py-22">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.35fr] items-start">
          <div data-reveal>
            <span className="inline-flex rounded-full bg-[#B6ECC0] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#1a3d1a]">
              Quick Answers
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-[#1a3d1a] leading-tight">
              Frequently Asked Grooming Budget Questions
            </h2>
            <p className="mt-3 text-sm text-[#4b5563]">
              Have a specific mixed breed, coat issue, or budget cap? Chat with our free AI Grooming Budget Advisor for a tailored equipment stack.
            </p>
            <div className="mt-6">
              <OpenChatButton label="Launch AI Grooming Advisor" />
            </div>
          </div>

          <div className="space-y-3" data-reveal data-reveal-delay="1">
            {HOME_FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-[#cfead2] bg-white p-5 open:shadow-md transition-shadow"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-bold text-[#1a3d1a]">
                  <span>{f.q}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFFDF0] text-lg font-bold text-[#1a3d1a] transition-transform group-open:rotate-45 group-open:bg-[#E86A10] group-open:text-white">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
