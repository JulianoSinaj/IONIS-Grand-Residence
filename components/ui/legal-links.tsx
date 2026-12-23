"use client";

import { useCopy } from "@/components/copy/copy-provider";
import { BusinessDetails, LegalDetail } from "@/components/ui/business-details";
import { CookieSettingsButton } from "@/components/ui/cookie-consent";
import { LocalLink } from "@/components/ui/local-link";
import { siteConfig } from "@/src/lib/site-config";

/** The site's policies. Add a page here, its word to `shell`, and every page's foot lists it. */
const POLICIES = [
  { name: "privacy", href: "/privacy-policy" },
  { name: "terms", href: "/terms-and-conditions" },
  { name: "refund", href: "/refund-policy" },
  { name: "cookiePolicy", href: "/cookie-policy" },
  { name: "accessibility", href: "/accessibility" },
] as const;

/** The company and its policies, which close every page. Outside `main` so it is the page's own footer. */
export function LegalLinks() {
  const copy = useCopy("shell");
  const { entity } = siteConfig.legal;
  return (
    <footer className="legal" data-tone="light">
      <section aria-labelledby="legal-company">
        <h2 id="legal-company" className="legal-company-title">
          {copy.company.title}
        </h2>
        <BusinessDetails className="legal-company" contactOnly />
      </section>
      <nav aria-label={copy.legal}>
        <ul>
          {POLICIES.map(({ name, href }) => (
            <li key={href}>
              <LocalLink href={href} className="quiet-link">
                {copy[name]}
              </LocalLink>
            </li>
          ))}
          <li>
            <CookieSettingsButton />
          </li>
        </ul>
      </nav>
      <p className="legal-illustrative">{copy.illustrative}</p>
      <p className="legal-rights">
        © 2026 <LegalDetail value={entity} />
        {/* "Sh.p.k." brings its own full stop. */}
        {entity.endsWith(".") ? " " : ". "}
        {copy.rights}
      </p>
    </footer>
  );
}
