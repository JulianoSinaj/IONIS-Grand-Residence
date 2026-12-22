import type { InclusionMarkName } from "@/components/ui/inclusion-mark";

type Inclusion = { mark: InclusionMarkName; name: string; note: string };

/** Only what the renders, the FAQ or the client confirm. Read in pairs on wide screens. */
export const INCLUSIONS: readonly Inclusion[] = [
  { mark: "view", name: "Sea views", note: "Living rooms look over the marina to the Ionian Sea." },
  { mark: "terrace", name: "A generous terrace", note: "Open air on the other side of the living room glass." },
  { mark: "standard", name: "High building standards", note: "Pale stone, walnut and glass from floor to ceiling." },
  { mark: "plan", name: "Well-planned rooms", note: "Living space along the glass, bedrooms set apart." },
  { mark: "parking", name: "Covered parking", note: "Three levels beneath the tower, out of the sun." },
  { mark: "security", name: "Security, 24/7", note: "The building is looked after day and night." },
  { mark: "lift", name: "Lifts to your floor", note: "Straight up from the parking levels to the homes." },
  { mark: "pool", name: "Pool, spa and fitness", note: "An infinity pool over the sea, an indoor one on level −4." },
  { mark: "table", name: "Restaurant and roof lounge", note: "Tables above the yachts, sofas in the open air." },
  { mark: "marina", name: "The marina next door", note: "Vlora Marina and the promenade begin beside the tower." },
];
