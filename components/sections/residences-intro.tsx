"use client";

import { ArrowDown } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { STORIES, ZONES } from "@/lib/building";
import { scrollToElement } from "@/lib/scroll";

/** Slides up over the /residences film: the zones of the tower, then the way into the deck. */
export function ResidencesIntro() {
  return (
    <section
      id="top"
      className="residences-intro"
      data-chapter
      data-tone="light"
      aria-label="The zones of the tower"
    >
      <p className="residences-teaser-eyebrow">{STORIES} stories, five zones</p>

      <div className="residences-intro-side">
        <ol className="residences-intro-zones">
          {ZONES.map((zone) => (
            <li key={zone.id}>
              <span className="residences-intro-levels">
                {String(zone.from).padStart(2, "0")}–{String(zone.to).padStart(2, "0")}
              </span>
              {zone.name}
            </li>
          ))}
        </ol>
        <Magnetic pull={0.25} className="justify-self-start">
          <a
            href="#tower"
            className="pill pill-solid"
            onClick={(event) => {
              const deck = document.getElementById("tower");
              if (!deck) return;
              event.preventDefault();
              scrollToElement(deck);
            }}
          >
            Enter the tower
            <ArrowDown className="pill-arrow-down" size={15} strokeWidth={1.75} aria-hidden />
          </a>
        </Magnetic>
      </div>
    </section>
  );
}
