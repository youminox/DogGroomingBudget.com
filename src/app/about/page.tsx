import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Editorial Methodology",
  description:
    "How DogGroomingBudget.com researches US dog grooming salon rates, breed coat schedules, and real Amazon clippers, force dryers, tables, and shampoos.",
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About & Methodology" }]} />
        <div className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-10 space-y-6">
          <h1 className="font-display text-3xl sm:text-5xl text-[#1a3d1a]">
            About {SITE_DOMAIN} &amp; How We Research Products
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#374151]">
            {SITE_DOMAIN} is an independent educational resource built for dog owners in the United States who want transparent numbers on professional salon grooming costs, realistic hybrid schedules, and durable home grooming gear.
          </p>

          <section className="space-y-3">
            <h2 className="font-display text-2xl text-[#1a3d1a]">
              How We Research &amp; Evaluate Dog Grooming Products
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#374151]">
              Every commercial buying guide on {SITE_DOMAIN} evaluates specific, verifiable brand models sold on Amazon—never anonymous placeholders or sponsored placements. Our editorial rubric checks five measurable dimensions:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm text-[#374151]">
              <li>
                <strong>Mechanical &amp; Motor Specifications:</strong> Strokes per minute (SPM), rotary vs. brushless constant-speed torque, A5 detachable blade compatibility, force-dryer HP/CFM airflow, home 15-amp GFCI electrical draw, and measured acoustic output (dB).
              </li>
              <li>
                <strong>Coat-Biology Safety:</strong> Whether a blade, rake, or shampoo respects canine skin pH (6.5–7.5), protects live double-coat guard hairs, and avoids preventable skin burns or brush burn.
              </li>
              <li>
                <strong>Multi-Year Total Cost of Ownership:</strong> Upfront kit cost plus ongoing consumables—16:1 and 32:1 shampoo concentrate dilution math, steel blade sharpening cycles, HEPA vacuum filters, and grinder sanding bands.
              </li>
              <li>
                <strong>US Salon Price Benchmarking:</strong> Cross-checked ranges across national chain salons (PetSmart, Petco), independent local shops, mobile vans (+30%–50%), and regional cost tiers (rural vs. high-cost metros).
              </li>
              <li>
                <strong>Honest Trade-Offs:</strong> Every recommended model includes clear pros, cons, and coat limitations so owners of Doodles, Huskies, Bulldogs, or Toy breeds never waste money on underpowered gear.
              </li>
            </ul>
          </section>

          <section className="space-y-2 border-t border-[#EFFDF0] pt-5">
            <h2 className="font-display text-2xl text-[#1a3d1a]">Ownership &amp; Editorial Contact</h2>
            <p className="text-sm text-[#374151]">
              {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
              <strong>{LEGAL_OWNER.location}</strong>. For editorial corrections, data inquiries, or business correspondence, email{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#1a3d1a] underline">
                {LEGAL_OWNER.email}
              </a>
              .
            </p>
            <p className="text-xs text-[#6b7280]">
              Medical disclaimer: Content on {SITE_DOMAIN} is for general grooming and budgeting education only and does not replace advice from a licensed veterinarian.
            </p>
          </section>

          <div className="pt-2">
            <Link
              href="/#calculator"
              className="inline-flex rounded-full bg-[#E86A10] px-6 py-3 text-sm font-bold text-white hover:bg-[#d45e0d]"
            >
              Try the Interactive Grooming Budget Calculator →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
