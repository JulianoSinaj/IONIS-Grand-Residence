"use client";

import { useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";

type Entry = { anchor: string; title: string };

/** Contents of a legal page. The clause being read carries the gold rule. */
export function LegalIndex({ label, entries }: { label: string; entries: readonly Entry[] }) {
  const ref = useRef<HTMLElement>(null);
  const [reading, setReading] = useState(entries[0]?.anchor);

  useGSAP(
    () => {
      for (const { anchor } of entries) {
        ScrollTrigger.create({
          trigger: document.getElementById(anchor),
          start: "top 20%",
          end: "bottom 20%",
          onToggle: (self) => {
            if (self.isActive) setReading(anchor);
          },
        });
      }
    },
    { scope: ref },
  );

  return (
    <nav ref={ref} className="legal-index" aria-label={label}>
      <ol>
        {entries.map(({ anchor, title }, i) => (
          <li key={anchor}>
            <a href={`#${anchor}`} aria-current={anchor === reading ? "location" : undefined}>
              <span className="legal-index-number" aria-hidden="true">
                {i + 1}
              </span>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
