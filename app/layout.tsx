import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import localFont from "next/font/local";
import { MotionRoot } from "@/components/providers/motion-root";
import { TopOnNavigate } from "@/components/providers/top-on-navigate";
import { SiteNav } from "@/components/ui/site-nav";
import { Veil } from "@/components/ui/veil";
import { JsonLd } from "@/src/components/seo/JsonLd";
import { siteConfig } from "@/src/lib/site-config";
import "./globals.css";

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
    { path: "./fonts/montserrat-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/montserrat-latin.woff2", weight: "100 900", style: "italic" },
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

/**
 * Defaults for every page. "./" is the address of the page itself, and link
 * previews take their title and description from it, so a new page only has to
 * name its own. The preview picture is `opengraph-image.jpg` beside this file.
 */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  applicationName: siteConfig.brandName,
  title: { default: siteConfig.title, template: siteConfig.titleTemplate },
  description: siteConfig.description,
  alternates: { canonical: "./" },
  robots: { ...crawl, googleBot: crawl },
  openGraph: {
    type: "website",
    siteName: siteConfig.brandName,
    url: "./",
    locale: siteConfig.locale,
  },
  twitter: { card: "summary_large_image" },
  verification: {
    google: siteConfig.verification.google || undefined,
    other: siteConfig.verification.bing
      ? { "msvalidate.01": siteConfig.verification.bing }
      : undefined,
  },
  formatDetection: { telephone: false, address: false, email: false },
};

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      className={`${numerals.variable} ${serif.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Before first paint: marks that scripts run, and opens the page at its hero. */}
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <MotionRoot>
          <TopOnNavigate />
          <Veil />
          <SiteNav />
          {children}
        </MotionRoot>
        <div className="grain" aria-hidden="true" />
        <JsonLd />
      </body>
    </html>
  );
}
