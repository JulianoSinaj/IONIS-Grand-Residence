import { lang as rootLang } from "next/root-params";
import { isLang, type Lang, MAIN } from "@/lib/languages";
import { de } from "./de";
import { type Copy, en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { sq } from "./sq";

export const COPY: Record<Lang, Copy> = { sq, en, it, fr, es, de };

/** The language of the page being rendered. Server components only. */
export async function currentLang(): Promise<Lang> {
  const lang = await rootLang();
  return typeof lang === "string" && isLang(lang) ? lang : MAIN;
}

/** Every word of that language. Client components use `useCopy` instead. */
export const currentCopy = async (): Promise<Copy> => COPY[await currentLang()];
