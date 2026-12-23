"use client";

import { Menu } from "@base-ui/react/menu";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useCopy, useLang } from "@/components/copy/copy-provider";
import { rememberLang } from "@/lib/choice";
import { type Lang, LANGUAGES, pathIn, pathWithoutLang } from "@/lib/languages";

type Langs = { langs: readonly Lang[] };

/** The same page in another language. A full load, so every word on the page changes at once. */
const useAddress = () => {
  const page = pathWithoutLang(usePathname());
  return (lang: Lang) => pathIn(lang, page);
};

/** Keeps the rest of the address too, such as the residence asked about on /contact. */
const choose = (link: HTMLAnchorElement, lang: Lang) => {
  rememberLang(lang);
  link.search = window.location.search;
};

/** In the bar: the current language, opening a short list of the others by their own names. */
export function LanguageMenu({ langs }: Langs) {
  const current = useLang();
  const { language } = useCopy("shell");
  const addressOf = useAddress();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [tone, setTone] = useState("dark");

  /* The bar steps aside on scroll, so a list left open would hang in the air. */
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener("scroll", close, { once: true, passive: true });
    return () => window.removeEventListener("scroll", close);
  }, [open]);

  return (
    <Menu.Root
      modal={false}
      open={open}
      onOpenChange={(next) => {
        // The list leaves the bar's tree, so it is told which ground it stands on.
        if (next) setTone(trigger.current?.closest<HTMLElement>("[data-tone]")?.dataset.tone ?? "dark");
        setOpen(next);
      }}
    >
      <Menu.Trigger ref={trigger} className="lang-trigger">
        <span className="sr-only">{language}: </span>
        {LANGUAGES[current].short}
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner className="lang-positioner" align="end" sideOffset={6} data-tone={tone}>
          <Menu.Popup className="lang-popup">
            {langs.map((lang) => (
              <Menu.LinkItem
                key={lang}
                href={addressOf(lang)}
                className="lang-item"
                lang={lang}
                hrefLang={lang}
                aria-current={lang === current ? "true" : undefined}
                onClick={(event) => choose(event.currentTarget as HTMLAnchorElement, lang)}
              >
                {LANGUAGES[lang].name}
              </Menu.LinkItem>
            ))}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** In the full-screen menu: every language in one line. */
export function LanguageRow({ langs, index }: Langs & { index: number }) {
  const current = useLang();
  const { language } = useCopy("shell");
  const addressOf = useAddress();
  return (
    <ul className="index-langs" aria-label={language} style={{ "--i": index } as CSSProperties}>
      {langs.map((lang) => (
        <li key={lang}>
          <a
            href={addressOf(lang)}
            className="index-lang"
            lang={lang}
            hrefLang={lang}
            aria-label={`${LANGUAGES[lang].name}, ${LANGUAGES[lang].short}`}
            aria-current={lang === current ? "true" : undefined}
            onClick={(event) => choose(event.currentTarget as HTMLAnchorElement, lang)}
          >
            {LANGUAGES[lang].short}
          </a>
        </li>
      ))}
    </ul>
  );
}
