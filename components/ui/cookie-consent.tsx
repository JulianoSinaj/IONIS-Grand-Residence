"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Switch } from "@base-ui/react/switch";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useRef, useState } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { LocalLink } from "@/components/ui/local-link";
import { ALL, CATEGORIES, NONE, saveConsent, useConsent } from "@/lib/consent";
import { duration, ease } from "@/lib/motion";
import { holdScroll } from "@/lib/scroll";

/** One dialog for the page, opened from the banner and from the foot of every page. */
const settings = Dialog.createHandle();

/** At the foot of every page: opens the cookie settings again. */
export function CookieSettingsButton() {
  const { settings: label } = useCopy("cookies");
  return (
    <Dialog.Trigger handle={settings} className="quiet-link">
      {label}
    </Dialog.Trigger>
  );
}

/** A band at the foot of the screen until the visitor chooses, and the settings behind it. */
export function CookieConsent() {
  const consent = useConsent();
  const copy = useCopy("cookies");
  const band = useRef<HTMLElement>(null);

  /* The page keeps clear of the band by its height, so nothing at its end, or focused, hides beneath. */
  useEffect(() => {
    const el = band.current;
    if (consent !== null || !el) return;
    const root = document.documentElement.style;
    const watch = new ResizeObserver(() => root.setProperty("--cookie-h", `${el.offsetHeight}px`));
    watch.observe(el);
    return () => {
      watch.disconnect();
      root.removeProperty("--cookie-h");
    };
  }, [consent]);

  return (
    <>
      <AnimatePresence>
        {consent === null && (
          <m.section
            key="banner"
            ref={band}
            className="cookie-banner"
            data-tone="dark"
            aria-label={copy.label}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1, transition: { duration: duration.panel, ease: ease.silkExit } }}
            exit={{ y: "100%", opacity: 0, transition: { duration: duration.panelExit, ease: ease.silkExit } }}
          >
            <p className="cookie-text">
              {copy.text}{" "}
              <LocalLink href="/cookie-policy" className="cookie-policy">
                {copy.policy}
              </LocalLink>
            </p>
            <div className="cookie-actions">
              <Dialog.Trigger handle={settings} className="quiet-link" aria-label={`${copy.customize}: ${copy.label}`}>
                {copy.customize}
              </Dialog.Trigger>
              {/* The two answers weigh the same: refusing is as easy as accepting. */}
              <button
                type="button"
                className="pill cookie-answer"
                aria-label={`${copy.reject}: ${copy.label}`}
                onClick={() => saveConsent(NONE)}
              >
                {copy.reject}
              </button>
              <button
                type="button"
                className="pill cookie-answer"
                aria-label={`${copy.accept}: ${copy.label}`}
                onClick={() => saveConsent(ALL)}
              >
                {copy.accept}
              </button>
            </div>
          </m.section>
        )}
      </AnimatePresence>

      <Dialog.Root handle={settings}>
        <Dialog.Portal>
          <Dialog.Backdrop className="cookie-backdrop" />
          <Dialog.Popup className="cookie-sheet" data-tone="dark" data-lenis-prevent>
            <Preferences />
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

/** Lives only while the dialog is open, so it always starts from the saved choice. */
function Preferences() {
  const saved = useConsent();
  const copy = useCopy("cookies");
  const id = useId();
  const [draft, setDraft] = useState(saved ?? NONE);
  useEffect(() => holdScroll(), []);

  return (
    <>
      <header className="cookie-head">
        <Dialog.Title className="cookie-title">
          {copy.title[0]}
          <em>{copy.title[1]}</em>
        </Dialog.Title>
        <Dialog.Close className="index-close" aria-label={copy.close}>
          <span aria-hidden="true" />
        </Dialog.Close>
      </header>

      <ul className="cookie-list">
        <li className="cookie-row">
          <p className="cookie-name">{copy.necessary.name}</p>
          <p className="cookie-about">{copy.necessary.about}</p>
          <p className="cookie-always">{copy.always}</p>
        </li>
        {CATEGORIES.map((category) => (
          <li key={category} className="cookie-row">
            <label className="cookie-name" htmlFor={`${id}-${category}`}>
              {copy[category].name}
            </label>
            <p id={`${id}-${category}-about`} className="cookie-about">
              {copy[category].about}
            </p>
            <Switch.Root
              id={`${id}-${category}`}
              nativeButton
              render={<button type="button" />}
              className="cookie-switch"
              aria-describedby={`${id}-${category}-about`}
              checked={draft[category]}
              onCheckedChange={(allowed) => setDraft((was) => ({ ...was, [category]: allowed }))}
            >
              <Switch.Thumb className="cookie-thumb" />
            </Switch.Root>
          </li>
        ))}
      </ul>

      <footer className="cookie-foot">
        <LocalLink href="/cookie-policy" className="quiet-link" onClick={() => settings.close()}>
          {copy.policy}
        </LocalLink>
        <Dialog.Close
          className="pill pill-solid"
          aria-label={`${copy.save}: ${copy.label}`}
          onClick={() => saveConsent(draft)}
        >
          {copy.save}
        </Dialog.Close>
      </footer>
    </>
  );
}
