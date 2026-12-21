/**
 * Everything search engines, link previews and AI crawlers are told about the
 * site. Metadata, JSON-LD, robots.txt, sitemap.xml, llms.txt and the web manifest
 * all read from here, on the server only.
 *
 * To launch: fill in the fields marked "TODO: swap on launch", set the variables
 * in `.env.example`, and redeploy. A field left empty is left out of the output.
 */

export type SiteLocale = {
  /** Language code for hreflang. Albanian is "sq", also when its URL is "/al". */
  language: string;
  /** Start of the URL: "" for none, or "/en", "/al". */
  prefix: string;
};

type SiteConfig = {
  siteUrl: string;
  brandName: string;
  shortName: string;
  alternateNames: string[];
  title: string;
  titleTemplate: string;
  description: string;
  /** Language of the page, and its Open Graph form. */
  language: string;
  locale: string;
  themeColor: string;
  location: {
    name: string;
    streetAddress: string;
    city: string;
    /** The city's name in Albanian, as people there search for it. */
    cityLocal: string;
    postalCode: string;
    country: string;
    countryCode: string;
    lat: number;
    lng: number;
  };
  email: string;
  phone: string;
  whatsapp: string;
  sameAs: string[];
  verification: { google: string; bing: string };
  /** Pages for the sitemap: "/", "/residences". No trailing slash. */
  routes: string[];
  /** The first one is the default. hreflang links appear once there are two. */
  locales: SiteLocale[];
};

export const siteConfig: SiteConfig = {
  // TODO: swap on launch. Set NEXT_PUBLIC_SITE_URL (for example
  // https://www.your-domain.com) rather than editing this line, then redeploy.
  siteUrl: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").origin,

  brandName: "The Ionis Grand",
  shortName: "Ionis Grand",
  alternateNames: ["Ionis Grand", "IONIS Grand"],

  title: "The Ionis Grand | 29-Story Luxury Waterfront Residences & Hotel in Vlora",
  titleTemplate: "%s | The Ionis Grand",
  description:
    "The Ionis Grand is a 29-story landmark of waterfront residences and hotel suites beside Vlora Marina, Albania. Explore every floor above the Ionian Sea.",
  language: "en",
  locale: "en_US",
  // --obsidian-950 in styles/tokens.css, for browser bars and the installed app.
  themeColor: "#030711",

  location: {
    name: "Vlora Waterfront",
    streetAddress: "Vlora Waterfront, adjacent to Vlora Marina",
    city: "Vlora",
    cityLocal: "Vlorë",
    postalCode: "", // TODO: swap on launch, optional
    country: "Albania",
    countryCode: "AL",
    // TODO: swap on launch. Rounded to the waterfront; replace with the exact plot.
    // The bar at the top of the page shows them to the minute: components/ui/site-nav.tsx.
    lat: 40.45,
    lng: 19.4833,
  },

  // TODO: swap on launch. Phone numbers in international form: "+355 69 000 0000".
  email: "",
  phone: "",
  whatsapp: "",
  // Full profile addresses: "https://www.instagram.com/…", "https://www.linkedin.com/company/…".
  sameAs: [],

  // Set in the environment, see `.env.example`.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
    bing: process.env.BING_SITE_VERIFICATION || "",
  },

  routes: ["/", "/residences", "/faq"],
  locales: [{ language: "en", prefix: "" }],
};

/** "/residences" → "https://…/residences". Home has no trailing slash, like its canonical. */
export const absoluteUrl = (path: string) =>
  path === "/" ? siteConfig.siteUrl : `${siteConfig.siteUrl}${path}`;

/** "+355 69 000 0000" → "https://wa.me/355690000000", or "" while there is no number. */
export const whatsappUrl = (number: string) => {
  const digits = number.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
};

export type ContactChannel = {
  label: string;
  /** What is shown: the address or number, or "Available soon" while it is empty. */
  value: string;
  /** Empty while the detail is not set: the row is then shown, but not a link. */
  href: string;
};

/** Email, phone, WhatsApp and Instagram, in that order, for the contact chapter and page. */
export function contactChannels(): ContactChannel[] {
  const { email, phone, whatsapp, sameAs } = siteConfig;
  const instagram = sameAs.find((url) => url.includes("instagram.com")) ?? "";
  const soon = (value: string) => value || "Available soon";
  return [
    { label: "Email", value: soon(email), href: email ? `mailto:${email}` : "" },
    { label: "Phone", value: soon(phone), href: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : "" },
    { label: "WhatsApp", value: soon(whatsapp), href: whatsappUrl(whatsapp) },
    {
      label: "Instagram",
      value: instagram ? `@${instagram.replace(/\/+$/, "").split("/").pop()}` : "Available soon",
      href: instagram,
    },
  ];
}
