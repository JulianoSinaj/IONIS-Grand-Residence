import { CookieChoice } from "@/components/sections/cookie-policy/cookie-choice";
import { CookieTable } from "@/components/sections/cookie-policy/cookie-table";
import { LegalPage } from "@/components/sections/legal-page";
import { currentCopy } from "@/lib/copy";
import { say } from "@/lib/copy/words";
import { BROWSER_HELP, POLICY_DATE } from "@/lib/cookies";
import { pageMetadata } from "@/src/lib/metadata";
import { siteConfig } from "@/src/lib/site-config";

export const generateMetadata = () => pageMetadata("/cookie-policy", "cookiePolicy");

export default async function CookiePolicyPage() {
  const { cookiePolicy, legal } = await currentCopy();
  return (
    <LegalPage
      id="cookies"
      words={cookiePolicy}
      updated={POLICY_DATE}
      note={siteConfig.legal.reviewed ? undefined : legal.draft}
      photo={{ src: "/images/renders/wardrobe.webp", position: "50% 84%" }}
      parts={{
        list: <CookieTable />,
        choice: <CookieChoice words={cookiePolicy.choice} />,
        browser: (
          <ul className="cookie-browsers">
            {BROWSER_HELP.map(({ name, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="quiet-link"
                  rel="noopener noreferrer"
                  aria-label={say(cookiePolicy.browserLink, { browser: name })}
                >
                  {name}
                </a>
              </li>
            ))}
          </ul>
        ),
      }}
    />
  );
}
