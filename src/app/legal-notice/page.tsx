import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description:
    "Official legal ownership details and contact information for DogGroomingBudget.com.",
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice & Contact" }]} />
        <div className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-[#374151]">
          <h1 className="font-display text-3xl sm:text-5xl text-[#1a3d1a]">
            Legal Notice &amp; Contact
          </h1>
          <div className="rounded-2xl border border-[#cfead2] bg-[#EFFDF0] p-5 space-y-2 text-[#1a3d1a]">
            <p>
              <strong>Website Domain:</strong> {SITE_DOMAIN} ({SITE_URL})
            </p>
            <p>
              <strong>Owner / Publisher:</strong> {LEGAL_OWNER.name}
            </p>
            <p>
              <strong>Domicile:</strong> {LEGAL_OWNER.location}
            </p>
            <p>
              <strong>Contact Email:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>
          <p>
            {SITE_DOMAIN} is an independent informational and consumer-comparison publication dedicated to helping dog owners budget for professional grooming and select reliable home dog grooming tools.
          </p>
          <p>
            All brand names, trademarks, and product model names referenced across our reviews (including Andis, Wahl, Heiniger, Oster, Flying Pig, Shelandy, Shernbao, K-9, MetroVac, Neakasa, Oneisall, AIRROBO, Chris Christensen, FURminator, Dremel, Casfuy, Earthbath, TropiClean, Booster Bath, Waterpik, and others) remain the property of their respective owners.
          </p>
        </div>
      </div>
    </div>
  );
}
