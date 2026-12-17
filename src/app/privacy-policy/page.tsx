import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for DogGroomingBudget.com detailing cookies, Google AdSense, Amazon affiliate redirects, AI chat logs, and user rights.",
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap py-12">
      <div className="mx-auto max-w-3xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
        <div className="rounded-3xl border border-[#cfead2] bg-white p-7 sm:p-10 space-y-5 text-sm sm:text-base leading-relaxed text-[#374151]">
          <h1 className="font-display text-3xl sm:text-5xl text-[#1a3d1a]">Privacy Policy</h1>
          <p className="text-xs text-[#6b7280]">Effective Date: December 16, 2026</p>
          <p>
            This Privacy Policy describes how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
            <strong>{LEGAL_OWNER.name}</strong> (domiciled in {LEGAL_OWNER.location}, contact email{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#1a3d1a]">
              {LEGAL_OWNER.email}
            </a>
            ), handles information when you visit our website.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">1. Information Collected</h2>
          <p>
            You can browse {SITE_DOMAIN} and use our Dog Grooming Budget Calculator without creating an account. Calculations run locally in your browser. If you use our optional online AI Grooming Advisor chat widget, your chat messages, anonymous browser session identifier, and page URL are stored securely in our Supabase database so we can deliver responses and improve guide recommendations. Do not submit sensitive personal, medical, or payment information inside the chat.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">2. Advertising &amp; Google AdSense</h2>
          <p>
            We use Google AdSense to display advertisements. Google and third-party vendors may use cookies to serve ads based on your prior visits to this or other websites. You can opt out of personalized advertising by visiting Google Ads Settings.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">3. Amazon Affiliate Links</h2>
          <p>
            Outbound links to Amazon.com or Amazon.es include associate tracking tags. Your browser timezone/locale may be read locally client-side to route European visitors to Amazon.es and US/global visitors to Amazon.com without storing personal geolocation records on our servers.
          </p>
          <h2 className="font-display text-2xl text-[#1a3d1a]">4. Data Rights &amp; Contact</h2>
          <p>
            You may request access to, correction of, or deletion of any chat inquiry data you submitted by emailing{" "}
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
