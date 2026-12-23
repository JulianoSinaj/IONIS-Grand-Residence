import type { Category } from "@/lib/consent";
import type { Copy } from "@/lib/copy/en";
import { CHOICE_COOKIE } from "@/lib/languages";
import { siteConfig } from "@/src/lib/site-config";

type Table = Copy["cookiePolicy"]["table"];

export type Stored = {
  /** Its name in the browser. Square brackets mark a name that is not known yet. */
  name: string;
  kind: keyof Table["kinds"];
  purpose: keyof Table["purposes"];
  /** Left out while no service has been chosen: the page then says so. */
  provider?: string;
  lasts: keyof Table["lasts"];
};

/** Day the policy last changed. Move it whenever its words or the list below change. */
export const POLICY_DATE = "2026-12-23";

/**
 * Everything the site keeps in a browser, as listed on /cookie-policy.
 *
 * TODO: before a script goes into `lib/consent-scripts.ts`, replace its
 * placeholder here with the service's real names, provider and durations.
 */
export const STORED: Record<"necessary" | Category, readonly Stored[]> = {
  necessary: [
    { name: CHOICE_COOKIE, kind: "cookie", purpose: "language", provider: siteConfig.brandName, lasts: "year" },
    // The key and its lifetime are set in `lib/consent.ts`.
    { name: "ionis-consent", kind: "local", purpose: "consent", provider: siteConfig.brandName, lasts: "cleared" },
  ],
  analytics: [{ name: "[ANALYTICS_COOKIE_ID]", kind: "cookie", purpose: "analytics", lasts: "unknown" }],
  marketing: [{ name: "[MARKETING_COOKIE_ID]", kind: "cookie", purpose: "marketing", lasts: "unknown" }],
};

/** Where each browser explains how to see, delete and block cookies. They open in the reader's language. */
export const BROWSER_HELP = [
  { name: "Chrome", href: "https://support.google.com/chrome/answer/95647" },
  { name: "Safari, iPhone", href: "https://support.apple.com/105082" },
  { name: "Safari, Mac", href: "https://support.apple.com/guide/safari/sfri11471/mac" },
  { name: "Firefox", href: "https://support.mozilla.org/kb/clear-cookies-and-site-data-firefox" },
  { name: "Edge", href: "https://support.microsoft.com/microsoft-edge/168dab11-0753-043d-7c16-ede5947fc64d" },
] as const;
