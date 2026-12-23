"use client";

import { useSyncExternalStore } from "react";

/** What a visitor may allow. Necessary storage (language, this choice) is not asked about. */
export const CATEGORIES = ["analytics", "marketing"] as const;
export type Category = (typeof CATEGORIES)[number];
export type Consent = Record<Category, boolean>;

export const ALL: Consent = { analytics: true, marketing: true };
export const NONE: Consent = { analytics: false, marketing: false };

const KEY = "ionis-consent";
/** Raise it when a category is added or changes meaning: every visitor is asked again. */
const VERSION = 1;

const listeners = new Set<() => void>();
let raw: string | null = null;
let current: Consent | null = null;

function parse(text: string | null): Consent | null {
  if (!text) return null;
  try {
    const saved = JSON.parse(text) as Partial<Consent> & { version?: number } | null;
    if (saved?.version !== VERSION) return null;
    // Only a plain `true` is a yes.
    return { analytics: saved.analytics === true, marketing: saved.marketing === true };
  } catch {
    return null;
  }
}

/** The saved choice, or null while the visitor has not made one. */
function read(): Consent | null {
  let next = raw;
  try {
    next = localStorage.getItem(KEY);
  } catch {
    // Storage is blocked: the choice lasts as long as the page does.
  }
  if (next !== raw) {
    raw = next;
    current = parse(next);
  }
  return current;
}

/** Keeps the choice and the moment it was made (`date`), as a record of it. Nothing on the site reads the date. */
export function saveConsent(consent: Consent) {
  current = consent;
  const text = JSON.stringify({ version: VERSION, date: new Date().toISOString(), ...consent });
  try {
    localStorage.setItem(KEY, text);
    raw = text;
  } catch {
    // As above.
  }
  for (const notify of listeners) notify();
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  // A choice made in another tab counts here too.
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

/** `undefined` on the server and until hydration, `null` when nothing was chosen yet. */
export const useConsent = (): Consent | null | undefined =>
  useSyncExternalStore<Consent | null | undefined>(subscribe, read, () => undefined);
