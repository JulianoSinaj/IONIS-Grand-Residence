import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionRoot } from "@/components/providers/motion-root";
import { RequestProvider } from "@/components/providers/request";
import { Cursor } from "@/components/ui/cursor";
import { SiteNav } from "@/components/ui/site-nav";
import { Veil } from "@/components/ui/veil";
import { JsonLd } from "@/src/components/seo/JsonLd";
import { siteConfig } from "@/src/lib/site-config";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.language}
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body>
        {/* Marks that scripts run, before first paint, so nothing hides without them. */}
        <script
          dangerouslySetInnerHTML={{ __html: 'document.documentElement.classList.add("js")' }}
        />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <MotionRoot>
          <RequestProvider>
            <Veil />
            <SiteNav />
            {children}
          </RequestProvider>
          <Cursor />
        </MotionRoot>
        <div className="grain" aria-hidden="true" />
        <JsonLd />
      </body>
    </html>
  );
}
