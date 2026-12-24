/**
 * The languages of the site. Albanian is the main one and has no prefix in its
 * address; the others open at /en, /it, /fr, /es and /de.
 *
 * `checked`: the translation has been reviewed and may be published. Set it to
 * false and the language works everywhere except on the live site.
 */
export const LANGUAGES = {
  sq: { name: "Shqip", short: "SQ", locale: "sq_AL", checked: true },
  en: { name: "English", short: "EN", locale: "en_US", checked: true },
  it: { name: "Italiano", short: "IT", locale: "it_IT", checked: true },
  fr: { name: "Français", short: "FR", locale: "fr_FR", checked: true },
  es: { name: "Español", short: "ES", locale: "es_ES", checked: true },
  de: { name: "Deutsch", short: "DE", locale: "de_DE", checked: true },
} as const;

export type Lang = keyof typeof LANGUAGES;

export const LANGS = Object.keys(LANGUAGES) as Lang[];
export const MAIN: Lang = "sq";
/** For visitors whose own language is not offered. */
export const FALLBACK: Lang = "en";
/** Remembers a language the visitor picked by hand. The only other thing kept is the cookie choice (`lib/consent.ts`). */
export const CHOICE_COOKIE = "ionis-lang";

export const isLang = (value: string | undefined): value is Lang =>
  value !== undefined && Object.hasOwn(LANGUAGES, value);

const live = process.env.VERCEL_ENV === "production";

/** Languages visitors can open. Server only: the browser cannot read VERCEL_ENV. */
export const openLangs = (): Lang[] => LANGS.filter((lang) => !live || LANGUAGES[lang].checked);

/** "/residences" in Italian → "/it/residences"; in Albanian it stays as it is. */
export function pathIn(lang: Lang, path: string): string {
  if (lang === MAIN || !path.startsWith("/")) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/**
 * "/it/residences" → "/residences". Albanian pages are "/sq/…" on the server and
 * have no prefix in the browser, so compare paths only after this.
 */
export function pathWithoutLang(path: string): string {
  const [, first, ...rest] = path.split("/");
  return isLang(first) ? `/${rest.join("/")}` : path;
}

/* ── Where a visitor is → what they read ───────────────────────────── */

const COUNTRIES: Record<Exclude<Lang, "en">, string> = {
  sq: "AL XK",
  it: "IT SM VA",
  fr: "FR MC GP MQ GF RE YT PM WF PF NC BL MF MA DZ TN SN CI ML BF NE TG BJ GA CG CD CM GN MG",
  es: "ES AD MX AR CO CL PE VE EC GT CU BO DO HN PY SV NI CR PA UY PR GQ",
  de: "DE AT LI",
};
/** Countries of several languages: there the browser's own language decides. */
const MIXED = new Set("CH BE LU CA MK ME".split(" "));

const BY_COUNTRY = new Map(
  Object.entries(COUNTRIES).flatMap(([lang, codes]) =>
    codes.split(" ").map((code) => [code, lang as Lang] as const),
  ),
);

/** The language to open in, from the visitor's country and, where needed, their browser. */
export function langFor(country: string, accepted: string | null): Lang {
  const open = openLangs();
  const offered = (lang: Lang | undefined) => (lang && open.includes(lang) ? lang : FALLBACK);
  if (!MIXED.has(country)) return offered(BY_COUNTRY.get(country));
  const wanted = (accepted ?? "")
    .split(",")
    .map((entry) => entry.trim().slice(0, 2).toLowerCase())
    .find((code) => isLang(code) && open.includes(code));
  return offered(wanted as Lang | undefined);
}
