import type { MetadataRoute } from "next";
import { absoluteUrl, type SiteLocale, siteConfig } from "@/src/lib/site-config";

const { routes, locales } = siteConfig;

/** When this version was built. Read once here, so the sitemap stays a static file. */
const built = new Date();

const addressOf = (route: string, { prefix }: SiteLocale) =>
  absoluteUrl(prefix && route === "/" ? prefix : `${prefix}${route}`);

/** Every route in every language. Add either to the config and it appears here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) => {
    const languages = Object.fromEntries([
      ...locales.map((locale) => [locale.language, addressOf(route, locale)]),
      ["x-default", addressOf(route, locales[0])],
    ]);
    return locales.map((locale) => ({
      url: addressOf(route, locale),
      lastModified: built,
      alternates: locales.length > 1 ? { languages } : undefined,
    }));
  });
}
