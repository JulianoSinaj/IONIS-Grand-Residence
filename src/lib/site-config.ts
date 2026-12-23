/**
 * Everything search engines, link previews and AI crawlers are told about the
 * site. Metadata, JSON-LD, robots.txt, sitemap.xml, llms.txt and the web manifest
 * all read from here. Text that is translated lives in lib/copy instead.
 *
 * To launch: fill in the fields marked "TODO: swap on launch", set the variables
 * in `.env.example`, and redeploy. A field left empty is left out of the output.
 */

import type { Copy } from "@/lib/copy/en";
import { REFUND_CONFIRMED } from "@/lib/refund";

type SiteConfig = {
  siteUrl: string;
  brandName: string;
  shortName: string;
  alternateNames: string[];
  titleTemplate: string;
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
  /** Where the Instagram row leads: a profile or a single reel. */
  instagram: string;
  sameAs: string[];
  /** Who runs the site, as the foot of every page and the legal pages name them. */
  legal: {
    /** The registered company name. */
    entity: string;
    /** NIPT, the Albanian tax number. */
    taxId: string;
    /** The registered office, which may differ from the sales gallery in `location`. */
    address: string;
    /** For legal mail. Inquiries go to `email` above. */
    email: string;
    phone: string;
    /** The service behind REQUEST_WEBHOOK_URL, named in the privacy policy. */
    inquiryProvider: string;
    /** How long an inquiry is kept after the last exchange, in months. */
    retentionMonths: string;
    /** Who answers for the company in the EU, with an address there (GDPR Art. 27). */
    euRepresentative: string;
    /** Whether a licensed attorney has approved the legal pages. Until then they say they are a draft. */
    reviewed: boolean;
  };
  verification: { google: string; bing: string };
  /** Pages for the sitemap: "/", "/residences". No trailing slash. */
  routes: string[];
};

export const siteConfig: SiteConfig = {
  // TODO: swap on launch. Set NEXT_PUBLIC_SITE_URL (for example
  // https://www.your-domain.com) rather than editing this line, then redeploy.
  siteUrl: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").origin,

  brandName: "The Ionis Grand",
  shortName: "Ionis Grand",
  alternateNames: ["Ionis Grand", "IONIS Grand"],

  titleTemplate: "%s | The Ionis Grand",
  // --obsidian-950 in styles/tokens.css, for browser bars and the installed app.
  themeColor: "#040f23",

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
  email: "julianosinaj@gmail.com",
  phone: "+355 69 340 5080",
  whatsapp: "+355 69 340 5080",
  instagram: "https://www.instagram.com/reel/Df44o9cuUYX/",
  // Full profile addresses: "https://www.instagram.com/…", "https://www.linkedin.com/company/…".
  sameAs: [],

  // TODO: swap on launch. The registered company. Fill each in here, once: the foot
  // of every page, the terms and the privacy policy follow, in every language.
  // A value in [BRACKETS] shows on the page as a marked gap; an empty one has no row.
  legal: {
    entity: "[LEGAL_ENTITY_NAME]",
    taxId: "[NIPT_TAX_ID]",
    address: "[REGISTERED_ADDRESS]",
    email: "[LEGAL_EMAIL]",
    phone: "[PHONE_NUMBER]",
    inquiryProvider: "[INQUIRY_PROVIDER]",
    retentionMonths: "[RETENTION_MONTHS]",
    euRepresentative: "[EU_REPRESENTATIVE]",
    reviewed: false,
  },

  // Set in the environment, see `.env.example`.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "",
    bing: process.env.BING_SITE_VERIFICATION || "",
  },

  // The refund policy joins once its figures are confirmed: until then it is a draft.
  routes: ["/", "/residences", "/amenities", "/contact", "/faq", "/privacy-policy", "/terms-and-conditions", "/cookie-policy", "/accessibility", ...(REFUND_CONFIRMED ? ["/refund-policy"] : [])],
};

/** "/residences" → "https://…/residences". Home has no trailing slash, like its canonical. */
export const absoluteUrl = (path: string) =>
  path === "/" ? siteConfig.siteUrl : `${siteConfig.siteUrl}${path}`;

/** "+355 69 000 0000" → "tel:+355690000000", or "" while there is no number. */
export const phoneUrl = (number: string) => (number ? `tel:${number.replace(/[^\d+]/g, "")}` : "");

/** "+355 69 000 0000" → "https://wa.me/355690000000", or "" while there is no number. */
export const whatsappUrl = (number: string, message = "") => {
  const digits = number.replace(/\D/g, "");
  if (!digits) return "";
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
};

export type ContactChannel = {
  kind: "email" | "phone" | "whatsapp" | "instagram";
  label: string;
  /** What is shown: the address or number, or "available soon" while it is empty. */
  value: string;
  /** Empty while the detail is not set: the row is then shown, but not a link. */
  href: string;
};

/** Email, phone, WhatsApp and Instagram, in that order, for the contact chapter and page. */
export function contactChannels({ contact, whatsapp: greeting }: Pick<Copy, "contact" | "whatsapp">): ContactChannel[] {
  const { email, phone, whatsapp, instagram } = siteConfig;
  // A reel's address ends in a code, not a handle.
  const handle = instagram.includes("/reel/")
    ? contact.reel
    : `@${instagram.replace(/\/+$/, "").split("/").pop()}`;
  const soon = (value: string) => value || contact.soon;
  return [
    { kind: "email", label: contact.email, value: soon(email), href: email ? `mailto:${email}` : "" },
    { kind: "phone", label: contact.phone, value: soon(phone), href: phoneUrl(phone) },
    { kind: "whatsapp", label: "WhatsApp", value: soon(whatsapp), href: whatsappUrl(whatsapp, greeting) },
    {
      kind: "instagram",
      label: "Instagram",
      value: instagram ? handle : contact.soon,
      href: instagram,
    },
  ];
}
