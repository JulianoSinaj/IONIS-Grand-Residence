"use client";

import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect, useState } from "react";
import { Monogram } from "@/components/ui/monogram";
import { holdScroll } from "@/lib/scroll";
import { contactChannels } from "@/src/lib/site-config";

/** The site's own pages only: chapters of the home page are not listed. */
export const ENTRIES = [
  { label: "Residences", href: "/residences" },
  { label: "Amenities", href: "/amenities" },
  { label: "Contact", href: "/contact" },
  { label: "Questions", href: "/faq" },
];

/** In the menu only, Home leads the list; on the wide bar the wordmark does that job. */
const MENU = [{ label: "Home", href: "/" }, ...ENTRIES];

/** The two ways to reach a person straight from the menu. */
const DIRECT = contactChannels().filter(
  (channel) => channel.href && (channel.label === "Phone" || channel.label === "WhatsApp"),
);

/** The wide bar: the same entries as the index, in one line. */
export function SiteLinks() {
  const pathname = usePathname();
  return (
    <ul className="site-links">
      {ENTRIES.map((entry) => (
        <li key={entry.href}>
          <Link
            href={entry.href}
            className="site-link"
            aria-current={pathname === entry.href ? "page" : undefined}
          >
            {entry.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Menu button and full-screen menu for phones and tablets: the house mark,
 * the pages, a direct line, and the signature that closes the home page.
 */
export function SiteIndex() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => (open ? holdScroll() : undefined), [open]);
  // A new page means the sheet has done its job.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="index-trigger" aria-label="Open menu">
        <span className="index-bars" aria-hidden="true">
          <i />
          <i />
        </span>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Popup className="index-sheet" data-tone="dark">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="index-head">
            <Dialog.Close className="index-close" aria-label="Close menu">
              <span aria-hidden="true" />
            </Dialog.Close>
          </div>

          <div className="index-body">
            <Link
              href="/"
              className="index-brand"
              aria-label="The Ionis Grand, home"
              onClick={() => setOpen(false)}
            >
              <Monogram weight={3} />
            </Link>

            <nav aria-label="Menu">
              <ul className="index-list">
                {MENU.map((entry, i) => (
                  <li key={entry.href} className="index-item" style={{ "--i": i } as CSSProperties}>
                    <Link
                      href={entry.href}
                      className="index-link"
                      aria-current={pathname === entry.href ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {entry.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <ul className="index-foot" style={{ "--i": MENU.length } as CSSProperties}>
            {DIRECT.map((channel) => (
              <li key={channel.label}>
                <a className="index-direct" href={channel.href}>
                  {channel.label === "Phone" ? "Call us" : channel.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="index-sign" style={{ "--i": MENU.length + 1 } as CSSProperties}>
            <p className="curtain-title" translate="no">The Ionis Grand</p>
            <span className="curtain-horizon" aria-hidden="true" />
            <p className="curtain-place">Vlora Waterfront · Ionian Sea</p>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
