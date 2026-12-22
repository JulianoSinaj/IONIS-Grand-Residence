import { scrollToElement } from "@/lib/scroll";

/** Fired when another chapter asks the deck for a floor. */
export const LEVEL_EVENT = "ionis:level";

/** Sends the tower to a level and the page to the tower. */
export function visitLevel(level: number): boolean {
  const deck = document.getElementById("tower");
  if (!deck) return false;
  window.dispatchEvent(new CustomEvent<number>(LEVEL_EVENT, { detail: level }));
  scrollToElement(deck);
  return true;
}
