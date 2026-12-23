import type { Category } from "@/lib/consent";

/** A script from outside, by address (`src`) or as a few lines of its own (`code`). */
export type ConsentScript = { id: string; category: Category } & (
  | { src: string; code?: never }
  | { code: string; src?: never }
);

/**
 * Every analytics and marketing script of the site. This is the only place to
 * add one: `ConsentScripts` requests it once its category is allowed, never
 * before. The site uses none yet. Its host must also be allowed in the
 * Content-Security-Policy of next.config.ts, or the browser refuses it.
 *
 *   { id: "stats", category: "analytics", src: "https://…/script.js" },
 */
export const CONSENT_SCRIPTS: readonly ConsentScript[] = [];
