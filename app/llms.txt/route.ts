import { STORIES, ZONES } from "@/lib/building";
import { en } from "@/lib/copy/en";
import { LANGUAGES, openLangs, pathIn } from "@/lib/languages";
import { absoluteUrl, siteConfig, whatsappUrl } from "@/src/lib/site-config";

/** The building in plain text, for AI search engines. Format: llmstxt.org. */
function profile(): string {
  const { brandName, alternateNames, location, email, phone, sameAs } = siteConfig;
  const whatsapp = whatsappUrl(siteConfig.whatsapp);

  const contact = [
    email && `- Email: ${email}`,
    phone && `- Phone: ${phone}`,
    whatsapp && `- WhatsApp: ${whatsapp}`,
    ...sameAs.map((profileUrl) => `- Profile: ${profileUrl}`),
  ].filter(Boolean);

  return [
    `# ${brandName}`,
    "",
    `> ${en.meta.description}`,
    "",
    `${brandName} (also written ${alternateNames[0]}) stands on the waterfront of ${location.city}, ${location.country}, between Vlora Marina and the Old Beach Park (Parku i Plazhit të Vjetër), facing the Ionian Sea. It is three attached towers, the tallest ${STORIES} stories, and brings a five-star hotel, private residences and sky penthouses together in one building. The city is ${location.cityLocal} in Albanian.`,
    "",
    "## Key facts",
    "",
    `- Name: ${brandName}`,
    "- Type: waterfront residences and five-star hotel",
    "- Architect: XDGA, Xaveer De Geyter Architects (Belgium)",
    `- Height: ${STORIES} stories above ground, 4 below: parking on -1 to -3, spa on -4`,
    `- Location: ${location.name}, between Vlora Marina and the Old Beach Park, ${location.city} (${location.cityLocal}), ${location.country}`,
    `- Coordinates: ${location.lat}, ${location.lng}`,
    "",
    "## Floors",
    "",
    ...ZONES.map((zone) => `- Levels ${zone.from} to ${zone.to}: ${en.deck.zones[zone.id].name}`),
    "",
    "## Accuracy",
    "",
    `${en.shell.illustrative} Nothing on the website is an offer.`,
    "The five-star category is planned and subject to official classification.",
    "",
    "## Pages",
    "",
    `- [${brandName}](${absoluteUrl(pathIn("en", "/"))}): an interactive elevation of all ${STORIES} floors, a floorplate for each level, and the shore by day and by night`,
    `- [Amenities and services](${absoluteUrl(pathIn("en", "/amenities"))}): covered parking, lobby, fitness room, restaurant, roof lounge, bar, yachting, spa with massages, infinity pool and housekeeping, told as one day`,
    "",
    "## Languages",
    "",
    ...openLangs().map((lang) => `- ${LANGUAGES[lang].name}: ${absoluteUrl(pathIn(lang, "/"))}`),
    ...(contact.length > 0 ? ["", "## Contact", "", ...contact] : []),
    "",
  ].join("\n");
}

export function GET() {
  return new Response(profile(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
