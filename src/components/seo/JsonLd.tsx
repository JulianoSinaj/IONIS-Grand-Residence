import { STORIES } from "@/lib/building";
import { absoluteUrl, siteConfig, whatsappUrl } from "@/src/lib/site-config";

type Json = string | number | boolean | undefined | Json[] | { [key: string]: Json };

/** Drops empty strings, lists and objects, so an unfilled field never reaches the markup. */
function prune(value: Json): Json {
  if (Array.isArray(value)) {
    const items = value.map(prune).filter((item) => item !== undefined);
    return items.length > 0 ? items : undefined;
  }
  if (typeof value === "object") {
    const entries = Object.entries(value)
      .map(([key, inner]) => [key, prune(inner)] as const)
      .filter(([, inner]) => inner !== undefined);
    return entries.length > 0 ? Object.fromEntries(entries) : undefined;
  }
  return value === "" ? undefined : value;
}

function graph(): Json {
  const { brandName, alternateNames, description, language, location, email, phone } = siteConfig;
  const home = absoluteUrl("/");
  const ids = {
    organization: `${home}/#organization`,
    website: `${home}/#website`,
    building: `${home}/#building`,
  };
  const whatsapp = whatsappUrl(siteConfig.whatsapp);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ids.organization,
        name: brandName,
        alternateName: alternateNames,
        url: home,
        description,
        logo: absoluteUrl("/icons/icon-512.png"),
        location: { "@id": ids.building },
        email,
        telephone: phone,
        contactPoint: [
          (email || phone) && {
            "@type": "ContactPoint",
            contactType: "sales",
            email,
            telephone: phone,
          },
          whatsapp && {
            "@type": "ContactPoint",
            contactType: "sales",
            name: "WhatsApp",
            url: whatsapp,
            telephone: siteConfig.whatsapp,
          },
        ],
        sameAs: siteConfig.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": ids.website,
        name: brandName,
        alternateName: alternateNames,
        url: home,
        description,
        inLanguage: language,
        publisher: { "@id": ids.organization },
        about: { "@id": ids.building },
      },
      {
        "@type": ["Place", "Residence"],
        "@id": ids.building,
        name: brandName,
        alternateName: alternateNames,
        url: home,
        description: `${STORIES}-story waterfront residences and hotel next to Vlora Marina in ${location.city}, ${location.country}, facing the Ionian Sea.`,
        image: absoluteUrl("/opengraph-image.jpg"),
        address: {
          "@type": "PostalAddress",
          streetAddress: location.streetAddress,
          addressLocality: location.city,
          postalCode: location.postalCode,
          addressCountry: location.countryCode,
        },
        geo: { "@type": "GeoCoordinates", latitude: location.lat, longitude: location.lng },
        containedInPlace: {
          "@type": "City",
          name: location.city,
          alternateName: location.cityLocal,
          sameAs: "https://www.wikidata.org/wiki/Q159610",
        },
        additionalProperty: { "@type": "PropertyValue", name: "Number of floors", value: STORIES },
      },
    ],
  };
}

/** Who this is, what the site is and where the building stands, as one linked graph. */
export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so that no text in the config can close this tag early.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(prune(graph())).replace(/</g, "\\u003c"),
      }}
    />
  );
}
