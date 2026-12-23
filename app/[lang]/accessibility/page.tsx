import { LegalPage } from "@/components/sections/legal-page";
import { currentCopy } from "@/lib/copy";
import { pageMetadata } from "@/src/lib/metadata";
import { phoneUrl, siteConfig } from "@/src/lib/site-config";

export const generateMetadata = () => pageMetadata("/accessibility", "accessibility");

/** Change it whenever the text changes, or the site is checked again. */
const CHECKED = "2026-12-23";

export default async function AccessibilityPage() {
  const { accessibility } = await currentCopy();
  const { email, phone } = siteConfig;
  return (
    <LegalPage
      id="accessibility"
      words={accessibility}
      updated={CHECKED}
      photo={{ src: "/images/renders/garden-water.webp", position: "50% 55%" }}
      values={{
        email: <a href={`mailto:${email}`}>{email}</a>,
        phone: (
          <a href={phoneUrl(phone)} className="whitespace-nowrap">
            {phone}
          </a>
        ),
      }}
    />
  );
}
