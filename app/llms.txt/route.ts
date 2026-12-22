import { STORIES, ZONES } from "@/lib/building";
import { absoluteUrl, siteConfig, whatsappUrl } from "@/src/lib/site-config";

/** The building in plain text, for AI search engines. Format: llmstxt.org. */
function profile(): string {
  const { brandName, alternateNames, description, location, email, phone, sameAs } = siteConfig;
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
    `> ${description}`,
    "",
    `${brandName} (also written ${alternateNames[0]}) is a single sculptural tower of ${STORIES} stories on the waterfront of ${location.city}, ${location.country}, directly adjacent to Vlora Marina and facing the Ionian Sea. It brings a hotel, private branded residences and sky penthouses together in one building. The city is ${location.cityLocal} in Albanian.`,
    "",
    "## Key facts",
    "",
    `- Name: ${brandName}`,
    "- Type: waterfront residences and hotel",
    `- Height: ${STORIES} stories above ground, 4 below: parking on -1 to -3, spa on -4`,
    `- Location: ${location.name}, adjacent to Vlora Marina, ${location.city} (${location.cityLocal}), ${location.country}`,
    `- Coordinates: ${location.lat}, ${location.lng}`,
    "",
    "## Floors",
    "",
    ...ZONES.map((zone) => `- Levels ${zone.from} to ${zone.to}: ${zone.name}`),
    "",
    "## Accuracy",
    "",
    "Layouts, areas and availability shown on the website are illustrative and not an offer.",
    "",
    "## Pages",
    "",
    `- [${brandName}](${absoluteUrl("/")}): an interactive elevation of all ${STORIES} floors, a floorplate for each level, and the shore by day and by night`,
    `- [Amenities and services](${absoluteUrl("/amenities")}): covered parking, lobby, fitness room, restaurant, roof lounge, bar, yachting, spa with massages, infinity pool and housekeeping, told as one day`,
    ...(contact.length > 0 ? ["", "## Contact", "", ...contact] : []),
    "",
  ].join("\n");
}

export function GET() {
  return new Response(profile(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
