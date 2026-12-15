import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/src/lib/site-config";

/** Search and AI answer engines are named, so a later rule for "*" cannot shut them out unnoticed. */
const CRAWLERS = ["*", "Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "PerplexityBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({ userAgent, allow: "/", disallow: "/api/" })),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
