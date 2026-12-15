import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { MotionRoot } from "@/components/providers/motion-root";
import { RequestProvider } from "@/components/providers/request";
import { Cursor } from "@/components/ui/cursor";
import { SiteNav } from "@/components/ui/site-nav";
import { Veil } from "@/components/ui/veil";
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

const title = "The Ionis Grand, a 28-story landmark on the Vlora waterfront";
const description =
  "Residences, hotel suites and sky penthouses beside Vlora Marina, Albania. Glide through all 28 floors and open any floorplate.";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "The Ionis Grand",
    type: "website",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  colorScheme: "dark",
  // --obsidian-950: the top of the page in either system theme.
  themeColor: "#030711",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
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
      </body>
    </html>
  );
}
