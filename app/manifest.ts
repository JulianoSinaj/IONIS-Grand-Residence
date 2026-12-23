import type { MetadataRoute } from "next";
import { sq } from "@/lib/copy/sq";
import { MAIN } from "@/lib/languages";
import { siteConfig } from "@/src/lib/site-config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: siteConfig.brandName,
    short_name: siteConfig.shortName,
    description: sq.meta.description,
    lang: MAIN,
    start_url: "/",
    display: "standalone",
    background_color: siteConfig.themeColor,
    theme_color: siteConfig.themeColor,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
