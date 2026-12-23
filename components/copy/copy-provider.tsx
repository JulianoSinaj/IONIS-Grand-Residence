"use client";

import { createContext, type ReactNode, useContext, useMemo } from "react";
import type { Chapter, Copy } from "@/lib/copy/en";
import { type Lang, MAIN } from "@/lib/languages";

type Provided = { lang: Lang; copy: Partial<Copy> };

const Words = createContext<Provided>({ lang: MAIN, copy: {} });

/** Hands text to the client components below it. Use `Chapters`, which picks the text on the server. */
export function CopyProvider({ lang, copy, children }: Provided & { children: ReactNode }) {
  const above = useContext(Words);
  const value = useMemo(() => ({ lang, copy: { ...above.copy, ...copy } }), [above, lang, copy]);
  return <Words value={value}>{children}</Words>;
}

export const useLang = (): Lang => useContext(Words).lang;

/** The words of one chapter. Its page must list the chapter in `Chapters`. */
export function useCopy<K extends Chapter>(chapter: K): Copy[K] {
  const words = useContext(Words).copy[chapter];
  if (!words) throw new Error(`No text for "${chapter}": add it to <Chapters of> on this page.`);
  return words as Copy[K];
}
