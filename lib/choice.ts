import { CHOICE_COOKIE, type Lang } from "@/lib/languages";

/** Keeps a language picked by hand for a year, so the visitor's country no longer decides. */
export function rememberLang(lang: Lang) {
  document.cookie = `${CHOICE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`;
}
