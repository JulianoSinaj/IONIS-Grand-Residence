/** The five moments of the day, in the order the sun meets them. */
export const MOMENTS = [
  { id: "arrival", label: "Arrival" },
  { id: "morning", label: "Morning" },
  { id: "noon", label: "Noon" },
  { id: "afternoon", label: "Afternoon" },
  { id: "evening", label: "Evening" },
] as const;

export type MomentId = (typeof MOMENTS)[number]["id"];
