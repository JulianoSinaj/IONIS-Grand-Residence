import { Fragment, type ReactNode } from "react";
import type { Lang } from "@/lib/languages";
import type { Counted, Halves } from "./en";

/** "Level {level}" + { level: 22 } → "Level 22". */
export const say = (text: string, values: Record<string, string | number>): string =>
  text.replace(/\{(\w+)\}/g, (whole, name: string) => String(values[name] ?? whole));

/** The same, where a value may be an element. */
export function fill(text: string, values: Record<string, ReactNode>): ReactNode {
  return text.split(/\{(\w+)\}/).map((part, i) => (
    <Fragment key={i}>{i % 2 === 0 ? part : values[part]}</Fragment>
  ));
}

/** "None available", "1 available", "3 available", each in its own grammar. */
export const count = (words: Counted, number: number, values: Record<string, number> = {}): string =>
  say(number === 0 ? words.none : number === 1 ? words.one : words.many, { count: number, ...values });

/** A figure with the language's own decimal mark: 74.8 or 74,8. */
export const figure = (lang: Lang, value: number, digits = 1): string => {
  const fixed = value.toFixed(digits);
  return lang === "en" ? fixed : fixed.replace(".", ",");
};

/** A heading: roman, then italic. */
export function Title({ of: [roman, italic], broken = false }: { of: Halves; broken?: boolean }) {
  return (
    <>
      {roman}
      {broken ? <br /> : null}
      <em>{italic}</em>
    </>
  );
}
