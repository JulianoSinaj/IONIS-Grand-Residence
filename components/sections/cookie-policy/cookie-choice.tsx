"use client";

import { useCopy } from "@/components/copy/copy-provider";
import { CookieSettingsButton } from "@/components/ui/cookie-consent";
import { CATEGORIES, useConsent } from "@/lib/consent";
import type { Copy } from "@/lib/copy/en";

/** What this browser has been told so far, and the way to change it. */
export function CookieChoice({ words }: { words: Copy["cookiePolicy"]["choice"] }) {
  const consent = useConsent();
  const names = useCopy("cookies");
  return (
    <div className="cookie-choice">
      <div role="status">
        {consent ? (
          <dl>
            {CATEGORIES.map((category) => (
              <div key={category}>
                <dt>{names[category].name}</dt>
                <dd>{consent[category] ? words.on : words.off}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>{words.none}</p>
        )}
      </div>
      <CookieSettingsButton />
    </div>
  );
}
