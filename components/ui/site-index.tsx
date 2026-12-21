"use client";

import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, type MouseEvent, useEffect, useState } from "react";
import { useRequest } from "@/components/providers/request";
import { holdScroll, scrollToElement } from "@/lib/scroll";

type Entry = { label: string; note: string; href: string };

/** Everything the site holds so far, in reading order. */
export const ENTRIES: Entry[] = [
  { label: "Residences", note: "29 stories, floor by floor", href: "/residences" },
  { label: "The Story", note: "The tower and its site", href: "/#story" },
  { label: "Marina", note: "The shore, day to night", href: "/#shore" },
  { label: "Contact", note: "A private viewing", href: "/contact" },
  { label: "Questions", note: "Answers, plainly", href: "/faq" },
];

/** Hash entries glide on the home page; everything else is a plain link. */
export function useEntryClick(beforeGo?: () => void) {
  const pathname = usePathname();
  return (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    beforeGo?.();
    const hash = href.startsWith("/#") ? href.slice(1) : null;
    if (!hash || pathname !== "/") return;
    event.preventDefault();
    const target = document.querySelector<HTMLElement>(hash);
    if (target) window.setTimeout(() => scrollToElement(target), 120);
  };
}

/** Opens the one-field request overlay for private access. */
export function useRegister() {
  const request = useRequest();
  return () =>
    request({
      id: "access",
      title: "Register interest",
      lead: "Leave one address and the residence team will write to you.",
    });
}

/** The wide bar: the same entries as the index, in one line. */
export function SiteLinks() {
  const go = useEntryClick();
  const pathname = usePathname();
  return (
    <ul className="site-links">
      {ENTRIES.map((entry) => (
        <li key={entry.href}>
          <Link
            href={entry.href}
            className="site-link"
            aria-current={pathname === entry.href ? "page" : undefined}
            onClick={(e) => go(e, entry.href)}
          >
            {entry.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function RegisterButton({ className }: { className?: string }) {
  const register = useRegister();
  return (
    <button type="button" className={className} onClick={register}>
      Register interest
    </button>
  );
}

/**
 * Menu button and full-screen index for phones and tablets. One sheet, one
 * list: the same words the wide bar carries, numbered like a plan sheet.
 */
export function SiteIndex() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => (open ? holdScroll() : undefined), [open]);
  // A new page means the sheet has done its job.
  useEffect(() => setOpen(false), [pathname]);

  const go = useEntryClick(() => setOpen(false));
  const openRegister = useRegister();

  function register() {
    setOpen(false);
    window.setTimeout(openRegister, 260);
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="index-trigger" aria-label={open ? "Close menu" : "Open menu"}>
        <span className="index-trigger-word data" aria-hidden="true">
          Menu
        </span>
        <span className="index-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Popup className="index-sheet" data-tone="dark" aria-label="Index">
          <div className="index-head">
            <Dialog.Title className="index-eyebrow data">Index</Dialog.Title>
            <Dialog.Close className="index-close data">Close</Dialog.Close>
          </div>

          <nav aria-label="Index" className="index-nav">
            <ol className="index-list">
              {ENTRIES.map((entry, i) => (
                <li key={entry.href} className="index-item" style={{ "--i": i } as CSSProperties}>
                  <Link href={entry.href} className="index-link" onClick={(e) => go(e, entry.href)}>
                    <span className="index-num data" aria-hidden="true">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="index-label">{entry.label}</span>
                    <span className="index-note data">{entry.note}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="index-foot" style={{ "--i": ENTRIES.length } as CSSProperties}>
            <button type="button" className="index-register" onClick={register}>
              Register interest
            </button>
            <p className="index-place data">Vlora Waterfront · Ionian Sea</p>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
