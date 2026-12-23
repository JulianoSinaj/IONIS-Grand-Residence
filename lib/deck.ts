import { scrollToElement } from "@/lib/scroll";

/** Fired when another chapter asks the deck for a floor. */
export const LEVEL_EVENT = "ionis:level";

/** Focuses the first match that is on show: phone and desktop controls are both in the page. */
export function focusShown(root: ParentNode, selector: string): HTMLElement | null {
  const target = [...root.querySelectorAll<HTMLElement>(selector)].find((element) => element.checkVisibility());
  target?.focus({ preventScroll: true });
  return target ?? null;
}

/** Sends the tower to a level, and the page and the keyboard to the tower. */
export function visitLevel(level: number): boolean {
  const deck = document.getElementById("tower");
  if (!deck) return false;
  window.dispatchEvent(new CustomEvent<number>(LEVEL_EVENT, { detail: level }));
  scrollToElement(deck);
  // With a plan open there is no slider yet: the deck moves focus as it changes stage.
  focusShown(deck, "[role=slider]");
  return true;
}
