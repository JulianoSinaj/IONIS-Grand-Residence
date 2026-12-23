import { LegalPage } from "@/components/sections/legal-page";
import { BusinessDetails, LegalDetail } from "@/components/ui/business-details";
import { currentCopy } from "@/lib/copy";
import { CHOICE_COOKIE } from "@/lib/languages";
import { pageMetadata } from "@/src/lib/metadata";
import { siteConfig } from "@/src/lib/site-config";

export const generateMetadata = () => pageMetadata("/privacy-policy", "privacy");

/** Change it whenever the text changes. */
const UPDATED = "2026-12-23";

const { entity, email, inquiryProvider, retentionMonths, euRepresentative, reviewed } = siteConfig.legal;

export default async function PrivacyPolicyPage() {
  const { privacy, contact, legal } = await currentCopy();
  return (
    <LegalPage
      id="privacy"
      words={privacy}
      updated={UPDATED}
      note={reviewed ? undefined : legal.draft}
      photo={{ src: "/images/renders/promenade-night.webp", position: "100% 28%" }}
      parts={{ controller: <BusinessDetails className="legal-rows" /> }}
      values={{
        entity: <LegalDetail value={entity} />,
        address: contact.address,
        provider: <LegalDetail value={inquiryProvider} />,
        months: <LegalDetail value={retentionMonths} />,
        representative: <LegalDetail value={euRepresentative} />,
        email: <LegalDetail value={email} href={`mailto:${email}`} />,
        cookie: <code translate="no">{CHOICE_COOKIE}</code>,
        consent: <code translate="no">ionis-consent</code>,
        authority: (
          <a href="https://idp.al" rel="noopener noreferrer">
            idp.al
          </a>
        ),
      }}
    />
  );
}
