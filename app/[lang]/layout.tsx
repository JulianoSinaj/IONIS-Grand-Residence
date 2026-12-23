import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { Chapters } from "@/components/copy/chapters";
import { ConsentScripts } from "@/components/providers/consent-scripts";
import { MotionRoot } from "@/components/providers/motion-root";
import { TopOnNavigate } from "@/components/providers/top-on-navigate";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { LegalLinks } from "@/components/ui/legal-links";
import { SiteNav } from "@/components/ui/site-nav";
import { SkipLink } from "@/components/ui/skip-link";
import { currentCopy, currentLang } from "@/lib/copy";
import { LANGS, openLangs } from "@/lib/languages";
import { JsonLd } from "@/src/components/seo/JsonLd";
import { siteConfig } from "@/src/lib/site-config";
import "../globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans-face",
  display: "swap",
});

/**
 * Every figure on the site is set in Montserrat, as the altitude reading is.
 * The face covers digits, % and ° only, and leads the display stack, so numbers
 * inside serif headings take it too. No fallback: an unranged one would take
 * over the letters.
 */
const numerals = localFont({
  src: [
    { path: "../fonts/montserrat-latin.woff2", weight: "100 900", style: "normal" },
    { path: "../fonts/montserrat-latin.woff2", weight: "100 900", style: "italic" },
  ],
  declarations: [
    { prop: "unicode-range", value: "U+0025, U+0030-0039, U+00B0" },
    // Brings the figures down to the serif's cap height.
    { prop: "size-adjust", value: "90%" },
  ],
  variable: "--font-numerals",
  display: "swap",
  adjustFontFallback: false,
});

/** Full previews wherever the page is listed. */
const crawl = {
  index: true,
  follow: true,
  "max-image-preview": "large",
  "max-snippet": -1,
  "max-video-preview": -1,
} as const;

/** Defaults for every page. A page adds its own words with `pageMetadata`. */
export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await currentCopy();
  return {
    metadataBase: new URL(siteConfig.siteUrl),
    applicationName: siteConfig.brandName,
    title: { default: meta.title, template: siteConfig.titleTemplate },
    description: meta.description,
    robots: { ...crawl, googleBot: crawl },
    twitter: { card: "summary_large_image" },
    verification: {
      google: siteConfig.verification.google || undefined,
      other: siteConfig.verification.bing
        ? { "msvalidate.01": siteConfig.verification.bing }
        : undefined,
    },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  colorScheme: "dark",
  themeColor: siteConfig.themeColor,
};

/**
 * `js` marks that scripts run, so nothing hides without them. Every load starts
 * at the top: no restored position, no jump to a `#anchor` left in the address,
 * and a page brought back from the browser's memory is loaded again.
 */
const boot = `document.documentElement.classList.add("js");
history.scrollRestoration="manual";
if(location.hash)history.replaceState(history.state,"",location.pathname+location.search);
scrollTo(0,0);
addEventListener("pageshow",function(e){if(e.persisted)location.reload()});`;

/** One set of pages for each language. */
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }));

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const lang = await currentLang();
  const { shell } = await currentCopy();
  return (
    <html
      lang={lang}
      className={`${numerals.variable} ${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Before first paint: marks that scripts run, and opens the page at its hero. */}
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <SkipLink>{shell.skip}</SkipLink>
        <Chapters of={["shell", "whatsapp", "cookies"]}>
          <MotionRoot>
            <TopOnNavigate />
            <ConsentScripts />
            {/* Ahead of the bar, so a keyboard meets the question first. */}
            <CookieConsent />
            <SiteNav langs={openLangs()} />
            {children}
            <LegalLinks />
          </MotionRoot>
        </Chapters>
        <div className="grain" aria-hidden="true" />
        <JsonLd />
      </body>
    </html>
  );
}
