"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { type Category, useConsent } from "@/lib/consent";
import { CONSENT_SCRIPTS } from "@/lib/consent-scripts";

/** Loads the scripts of the allowed categories. Without a choice, none is even requested. */
export function ConsentScripts() {
  const consent = useConsent();
  const ran = useRef(new Set<Category>());

  /* A script that has run cannot be taken back, so a withdrawn yes starts the page again without it. */
  useEffect(() => {
    if ([...ran.current].some((category) => !consent?.[category])) {
      window.location.reload();
      return;
    }
    for (const { category } of CONSENT_SCRIPTS) if (consent?.[category]) ran.current.add(category);
  }, [consent]);

  return CONSENT_SCRIPTS.filter(({ category }) => consent?.[category]).map(({ id, src, code }) =>
    src ? (
      <Script key={id} id={id} src={src} />
    ) : (
      <Script key={id} id={id}>
        {code}
      </Script>
    ),
  );
}
