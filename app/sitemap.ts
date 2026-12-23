import type { MetadataRoute } from "next";
import { openLangs, pathIn } from "@/lib/languages";
import { alternatesOf } from "@/src/lib/metadata";
import { absoluteUrl, siteConfig } from "@/src/lib/site-config";

/** When this version was built. Read once here, so the sitemap stays a static file. */
const built = new Date();

/** Every route in every open language. Add a page to the config, or a language to the list, and it appears here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return siteConfig.routes.flatMap((route) =>
    openLangs().map((lang) => ({
      url: absoluteUrl(pathIn(lang, route)),
      lastModified: built,
      alternates: { languages: alternatesOf(route) },
    })),
  );
}
