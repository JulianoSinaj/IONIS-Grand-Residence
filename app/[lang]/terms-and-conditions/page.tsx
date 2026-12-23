import { LegalPage } from "@/components/sections/legal-page";
import { BusinessDetails, LegalDetail } from "@/components/ui/business-details";
import { currentCopy } from "@/lib/copy";
import { pageMetadata } from "@/src/lib/metadata";
import { siteConfig } from "@/src/lib/site-config";

export const generateMetadata = () => pageMetadata("/terms-and-conditions", "terms");

export default async function TermsPage() {
  const copy = await currentCopy();
  return (
    <LegalPage
      id="terms"
      words={copy.terms}
      updated="2026-12-23"
      note={siteConfig.legal.reviewed ? undefined : copy.legal.draft}
      values={{ entity: <LegalDetail value={siteConfig.legal.entity} /> }}
      parts={{ company: <BusinessDetails className="legal-rows" /> }}
      photo={{ src: "/images/renders/vlora-night-soft.webp", position: "62% 45%" }}
    />
  );
}
