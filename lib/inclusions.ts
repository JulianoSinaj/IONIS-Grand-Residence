import type { InclusionMarkName } from "@/components/ui/inclusion-mark";

/**
 * Only what the renders, the FAQ or the client confirm, two to a row on wide
 * screens. The sentences are in `lib/copy`, under `inclusions.items`.
 */
export const INCLUSIONS: readonly InclusionMarkName[] = [
  "view",
  "terrace",
  "standard",
  "plan",
  "parking",
  "security",
  "lift",
  "pool",
  "table",
  "marina",
];
