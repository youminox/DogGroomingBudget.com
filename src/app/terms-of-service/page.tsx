import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing access to DogGroomingBudget.com, interactive budget calculations, product reviews, and AI chat responses.",
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
        <div className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-[#374151]">
          <h1 className="font-display text-3xl sm:text-5xl text-[#1a3d1a]">Terms of Service</h1>
          <p className="text-xs text-[#6b7280]">Effective Date: December 16, 2026</p>
          <p>
            By accessing or using <strong>{SITE_DOMAIN}</strong> (operated by{" "}
            <strong>{LEGAL_OWNER.name}</strong>, {LEGAL_OWNER.location}), you agree to these Terms of Service.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">1. Educational Purpose &amp; No Veterinary Advice</h2>
          <p>
            All grooming cost estimates, break-even calculations, coat-care instructions, and equipment reviews on {SITE_DOMAIN} are provided strictly for general educational and budgeting purposes. Nothing on this website constitutes veterinary diagnosis or medical treatment. Always consult a licensed veterinarian for skin infections, severe matting, ear disease, or behavioral sedation needs.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">2. Price Estimates &amp; Third-Party Merchants</h2>
          <p>
            Salon rates and Amazon equipment prices shown in guides and calculators represent typical US market estimates and change without notice. All purchases take place on third-party platforms such as Amazon under their respective terms and return policies.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">3. Intellectual Property</h2>
          <p>
            All original articles, calculator logic, data tables, and visual layouts on {SITE_DOMAIN} are owned by {LEGAL_OWNER.name}. You may not scrape, republish, or commercially redistribute site content without written permission.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">4. Contact</h2>
          <p>
            Questions regarding these terms may be sent to{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold underline text-[#1a3d1a]">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
