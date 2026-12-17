import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description:
    "Affiliate transparency notice for DogGroomingBudget.com in compliance with FTC guidelines and the Amazon Services LLC Associates Program.",
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate Disclosure" }]} />
        <div className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-[#374151]">
          <h1 className="font-display text-3xl sm:text-5xl text-[#1a3d1a]">
            Amazon Affiliate Disclosure
          </h1>
          <p className="rounded-2xl border border-[#B6ECC0] bg-[#EFFDF0] p-4 font-semibold text-[#1a3d1a]">
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
          <p>
            {SITE_DOMAIN} participates in the Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate advertising programs designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com (USA) and Amazon.es (Spain).
          </p>
          <p>
            When you click an outbound product link to Amazon on {SITE_DOMAIN} (marked with <code>rel=&quot;nofollow sponsored&quot;</code>) and make a qualifying purchase, we may receive a small commission at <strong>zero extra cost to you</strong>. Product prices and availability on Amazon fluctuate frequently and are controlled exclusively by Amazon and its sellers.
          </p>
          <p>
            Affiliate commissions never influence our editorial evaluations, break-even calculations, or pros-and-cons assessments. We list both budget and professional models honestly so you can decide which setup fits your dog&apos;s coat and household budget.
          </p>
          <p className="border-t border-[#EFFDF0] pt-4 text-xs text-[#6b7280]">
            Website Owner: {LEGAL_OWNER.name}, {LEGAL_OWNER.location} — Contact:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#1a3d1a]">
              {LEGAL_OWNER.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
