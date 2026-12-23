"use client";

import { Dialog } from "@base-ui/react/dialog";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useState } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { LanguageRow } from "@/components/ui/language-menu";
import { LocalLink } from "@/components/ui/local-link";
import { Monogram } from "@/components/ui/monogram";
import { type Lang, pathWithoutLang } from "@/lib/languages";
import { holdScroll } from "@/lib/scroll";
import { phoneUrl, siteConfig, whatsappUrl } from "@/src/lib/site-config";

type Entry = { name: "home" | "residences" | "amenities" | "contact" | "faq"; href: string };

/** The site's own pages only: chapters of the home page are not listed. */
const ENTRIES: readonly Entry[] = [
  { name: "residences", href: "/residences" },
  { name: "amenities", href: "/amenities" },
  { name: "contact", href: "/contact" },
  { name: "faq", href: "/faq" },
];

/** In the menu only, Home leads the list; on the wide bar the wordmark does that job. */
const MENU: readonly Entry[] = [{ name: "home", href: "/" }, ...ENTRIES];

/** The wide bar: the same entries as the index, in one line. */
export function SiteLinks() {
  const pathname = pathWithoutLang(usePathname());
  const copy = useCopy("shell");
  return (
    <ul className="site-links">
      {ENTRIES.map((entry) => (
        <li key={entry.href}>
          <LocalLink
            href={entry.href}
            className="site-link"
            aria-current={pathname === entry.href ? "page" : undefined}
          >
            {copy[entry.name]}
          </LocalLink>
        </li>
      ))}
    </ul>
  );
}

/**
 * Menu button and full-screen menu for phones and tablets: the house mark,
 * the pages, a direct line, and the signature that closes the home page.
 */
export function SiteIndex({ langs }: { langs: readonly Lang[] }) {
  const [open, setOpen] = useState(false);
  const pathname = pathWithoutLang(usePathname());
  const copy = useCopy("shell");
  const greeting = useCopy("whatsapp");
  /** The two ways to reach a person straight from the menu. */
  const direct = [
    { label: copy.call, spoken: undefined, href: phoneUrl(siteConfig.phone) },
    { label: "WhatsApp", spoken: copy.chat, href: whatsappUrl(siteConfig.whatsapp, greeting) },
  ].filter((way) => way.href);
  // A new page means the sheet has done its job, Back and Forward included.
  const [shown, setShown] = useState(pathname);
  if (shown !== pathname) {
    setShown(pathname);
    setOpen(false);
  }
  useEffect(() => (open ? holdScroll() : undefined), [open]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="index-trigger" aria-label={copy.openMenu}>
        <span className="index-bars" aria-hidden="true">
          <i />
          <i />
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Popup className="index-sheet" data-tone="dark">
          <Dialog.Title className="sr-only">{copy.menu}</Dialog.Title>
          <div className="index-head">
            <Dialog.Close className="index-close" aria-label={copy.closeMenu}>
              <span aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div className="index-body">
            <LocalLink
              href="/"
              className="index-brand"
              aria-label={copy.toHome}
              onClick={() => setOpen(false)}
            >
              <Monogram weight={3} />
            </LocalLink>

            <nav aria-label={copy.menu}>
              <ul className="index-list">
                {MENU.map((entry, i) => (
                  <li key={entry.href} className="index-item" style={{ "--i": i } as CSSProperties}>
                    <LocalLink
                      href={entry.href}
                      className="index-link"
                      aria-current={pathname === entry.href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {copy[entry.name]}
                    </LocalLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <LanguageRow langs={langs} index={MENU.length} />

          <ul className="index-foot" style={{ "--i": MENU.length + 1 } as CSSProperties}>
            {direct.map((way) => (
              <li key={way.label}>
                <a className="index-direct" href={way.href} aria-label={way.spoken}>
                  {way.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="index-sign" style={{ "--i": MENU.length + 2 } as CSSProperties}>
            <p className="curtain-title" translate="no">The Ionis Grand</p>
            <span className="curtain-horizon" aria-hidden="true" />
            <p className="curtain-place">{copy.place}</p>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
