import type { InclusionMarkName } from "@/components/ui/inclusion-mark";

type Inclusion = { mark: InclusionMarkName; text: string };

/** Only what the renders, the FAQ or the client confirm. One sentence each, two to a row on wide screens. */
export const INCLUSIONS: readonly Inclusion[] = [
  { mark: "view", text: "Sea views from the living room, over the marina." },
  { mark: "terrace", text: "A generous terrace just outside the living room." },
  { mark: "standard", text: "High standards, in pale stone, walnut and glass." },
  { mark: "plan", text: "Well-planned rooms, with the bedrooms set apart." },
  { mark: "parking", text: "Covered parking on three levels beneath the tower." },
  { mark: "security", text: "Security that looks after the building day and night." },
  { mark: "lift", text: "Lifts straight from the parking levels to your floor." },
  { mark: "pool", text: "An infinity pool over the sea, a spa and a fitness room." },
  { mark: "table", text: "A restaurant over the marina and a roof lounge." },
  { mark: "marina", text: "Vlora Marina and the promenade beside the tower." },
];
