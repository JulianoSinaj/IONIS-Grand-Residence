"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Tabs } from "@base-ui/react/tabs";
import { ArrowUpRight, Plus } from "lucide-react";
import * as m from "motion/react-m";
import Image from "next/image";
import { type ReactNode, useState } from "react";
import { useRequest } from "@/components/providers/request";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { altitudeOf, horizonOf, LEVELS, OPENING_LEVEL, ZONES } from "@/lib/building";
import { spring } from "@/lib/motion";

type Entry = { q: string; a: ReactNode };
type Topic = { id: string; label: string; entries: Entry[] };

const span = (from: number, to: number) => (from === to ? `Level ${from}` : `Levels ${from}–${to}`);

/**
 * Questions a buyer asks before they ask for a dossier, in three short topics.
 * Every number is read from lib/building.ts; nothing here is promised that the
 * page cannot show.
 */
export function Faq({ as = "h2", heading = true }: { as?: "h1" | "h2"; heading?: boolean }) {
  const request = useRequest();
  const [topic, setTopic] = useState("building");
  const access = () =>
    request({
      id: "access",
      title: "Private access",
      lead: "Leave one address and the residence team will write to you.",
    });

  const topics: Topic[] = [
    {
      id: "building",
      label: "The building",
      entries: [
        {
          q: "Where does the tower stand?",
          a: "On the Vlora waterfront, directly beside Vlora Marina, with the Ionian Sea in front of it and the bay opening to the south-west.",
        },
        {
          q: "What is on each level?",
          a: (
            <ul className="faq-zones">
              {ZONES.map((zone) => (
                <li key={zone.id}>
                  <span className="faq-data">{span(zone.from, zone.to)}</span>
                  <span>{zone.name}</span>
                </li>
              ))}
              <li>
                <span className="faq-data">−1 to −3</span>
                <span>Parking</span>
              </li>
              <li>
                <span className="faq-data">−4</span>
                <span>Spa</span>
              </li>
            </ul>
          ),
        },
        {
          q: "How far can I see from my floor?",
          a: (
            <>
              The horizon moves with you. From level {OPENING_LEVEL}, at{" "}
              <span className="faq-data">{altitudeOf(OPENING_LEVEL).toFixed(1)} m</span>, the sea
              line is <span className="faq-data">{horizonOf(OPENING_LEVEL).toFixed(1)} km</span> away.
              From the penthouses at level {LEVELS}, it is{" "}
              <span className="faq-data">{horizonOf(LEVELS).toFixed(1)} km</span>.
            </>
          ),
        },
        {
          q: "What do residents share?",
          a: "An infinity pool terrace with cabanas over the sea, a roof lounge, a restaurant above the marina, a fitness room facing the water and a spa with an indoor pool on level −4.",
        },
        {
          q: "Is there parking?",
          a: "Yes. Three levels below ground, −1 to −3, reached directly from the lifts.",
        },
      ],
    },
    {
      id: "residences",
      label: "Residences",
      entries: [
        {
          q: "Which residences are there?",
          a: "Hotel suites on the lower levels, one-bedroom residences with a study and three-bedroom corner residences above them, and four-bedroom sky penthouses on the top two levels.",
        },
        {
          q: "How is a hotel suite different from a residence?",
          a: "Hotel suites sit on levels 3 to 8 and belong to The Ionis Hotel. The residences, from level 9 upward, are private homes, with the penthouses at the top.",
        },
        {
          q: "Are the residences finished when handed over?",
          a: "The interiors on this site are the studio's renders of the intended finish. The specification and what is included are listed in each residence's dossier.",
        },
        {
          q: "Can I see a residence in person?",
          a: "Yes, by appointment. Ask for a private viewing and the residence team will set a time at the sales gallery on the Vlora waterfront.",
        },
        {
          q: "Are the plans and availability final?",
          a: "No. The plans and availability marks in the deck are illustrative, so you can see how the building is arranged. The dossier carries the final layouts and areas, and the residence team confirms what is open when you write.",
        },
      ],
    },
    {
      id: "buying",
      label: "Buying",
      entries: [
        {
          q: "Where are prices and payment plans?",
          a: "They are not published. They are sent privately, with the dossier for the residence you ask about.",
        },
        {
          q: "Can I buy from abroad?",
          a: "Yes. Buyers from abroad are welcome, and the residence team explains each step and the documents needed, in writing, by phone or on WhatsApp, as you prefer.",
        },
        {
          q: "When is the building complete?",
          a: "The timeline is sent with the dossier, and the residence team keeps you informed at each stage.",
        },
        {
          q: "How do I reserve a residence?",
          a: "Write to the residence team with the residence you want. They confirm whether it is open and explain how a reservation is made.",
        },
        {
          q: "How do I ask for a dossier?",
          a: "Choose a residence in the deck and request its dossier, or ask for private access with one email address. Nothing is confirmed on screen until the request has actually reached the team.",
        },
      ],
    },
  ];

  return (
    <section id="questions" className="faq" data-chapter data-tone="light" aria-labelledby={heading ? "faq-title" : undefined} aria-label={heading ? undefined : "Questions"}>
      <Tabs.Root
        className="faq-grid"
        value={topic}
        onValueChange={(value) => setTopic(String(value))}
      >
        <figure className="faq-photo">
          <Image
            src="/images/renders/roof-lounge.webp"
            alt="The roof lounge of The Ionis Grand: sofas on a planted terrace in full sun, the bay and the hills beyond"
            width={1086}
            height={1448}
            quality={92}
            sizes="(min-width: 64rem) 46vw, 100vw"
          />
        </figure>

        <div className="faq-head">
          {heading ? (
            <MaskedHeading id="faq-title" className="faq-title" as={as}>
              {"Before "}
              <em>you ask</em>
            </MaskedHeading>
          ) : null}

          <Tabs.List className="faq-topics" aria-label="Topics">
            {topics.map((t) => (
              <Tabs.Tab key={t.id} value={t.id} className="faq-topic">
                {t.id === topic ? (
                  <m.span
                    className="faq-topic-fill"
                    layoutId="faq-topic-fill"
                    transition={spring.tactile}
                  />
                ) : null}
                <span className="faq-topic-label">{t.label}</span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </div>

        <div className="faq-body">
          {topics.map((t) => (
            <Tabs.Panel key={t.id} value={t.id} className="faq-topic-panel">
              <Accordion.Root className="faq-list" multiple={false} defaultValue={[t.entries[0].q]}>
                {t.entries.map((entry) => (
                  <Accordion.Item key={entry.q} value={entry.q} className="faq-entry">
                    <Accordion.Header className="faq-q">
                      <Accordion.Trigger className="faq-trigger">
                        <span>{entry.q}</span>
                        <Plus className="faq-mark" size={18} strokeWidth={1.25} aria-hidden />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel className="faq-panel">
                      <div className="faq-a">{entry.a}</div>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </Tabs.Panel>
          ))}
        </div>

        <p className="faq-more">
          <span>Not answered here?</span>
          <button type="button" className="faq-link" onClick={access}>
            Write to the residence team
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden />
          </button>
        </p>
      </Tabs.Root>
    </section>
  );
}
