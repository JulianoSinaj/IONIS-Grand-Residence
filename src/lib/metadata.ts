import type { Metadata } from "next";
import { COPY, currentLang } from "@/lib/copy";
import type { Copy } from "@/lib/copy/en";
import { FALLBACK, type Lang, LANGUAGES, MAIN, openLangs, pathIn } from "@/lib/languages";
import { absoluteUrl, siteConfig } from "@/src/lib/site-config";

/** The same page in every open language, for hreflang. Everyone else is sent to English. */
export function alternatesOf(path: string): Record<string, string> {
  const open = openLangs();
  return {
    ...Object.fromEntries(open.map((lang) => [lang, absoluteUrl(pathIn(lang, path))])),
    "x-default": absoluteUrl(pathIn(open.includes(FALLBACK) ? FALLBACK : MAIN, path)),
  };
}

/** The picture shown when a link is shared. Made by `npm run share`. */
export const shareImage = (lang: Lang) => `/images/share/${lang}.jpg`;

/** Title, description, addresses and link preview of one page. The home page has no `name`. */
export async function pageMetadata(path: string, name?: keyof Copy["meta"]["pages"]): Promise<Metadata> {
  const lang = await currentLang();
  const { meta } = COPY[lang];
  const words = name ? meta.pages[name] : undefined;
  const url = absoluteUrl(pathIn(lang, path));
  return {
    ...words,
    alternates: { canonical: url, languages: alternatesOf(path) },
    openGraph: {
      type: "website",
      siteName: siteConfig.brandName,
      url,
      locale: LANGUAGES[lang].locale,
      alternateLocale: openLangs()
        .filter((other) => other !== lang)
        .map((other) => LANGUAGES[other].locale),
      images: [{ url: shareImage(lang), width: 1200, height: 630, alt: meta.share }],
    },
  };
}
