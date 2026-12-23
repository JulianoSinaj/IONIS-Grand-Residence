"use client";

import { Accordion } from "@base-ui/react/accordion";
import { Tabs } from "@base-ui/react/tabs";
import { ArrowUpRight, Plus } from "lucide-react";
import * as m from "motion/react-m";
import Image from "next/image";
import { type ReactNode, useState } from "react";
import { useCopy, useLang } from "@/components/copy/copy-provider";
import { LocalLink } from "@/components/ui/local-link";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { RenderNote } from "@/components/ui/render-note";
import { RefundLink } from "@/components/ui/refund-link";
import { altitudeOf, horizonOf, LEVELS, OPENING_LEVEL, ZONES } from "@/lib/building";
import { figure, fill, say, Title } from "@/lib/copy/words";
import { spring } from "@/lib/motion";

/**
 * Questions a buyer asks before they ask for a dossier, in three short topics.
 * Every number is read from lib/building.ts; nothing here is promised that the
 * page cannot show.
 */
export function Faq({ as = "h2", heading = true }: { as?: "h1" | "h2"; heading?: boolean }) {
  const [topic, setTopic] = useState("building");
  const lang = useLang();
  const copy = useCopy("faq");
  const { zones } = useCopy("deck");
  const { topics } = copy;

  const span = (from: number, to: number) => say(from === to ? copy.level : copy.levels, { from, to });
  const data = (value: string) => <span className="faq-data">{value}</span>;
  /** What the answers leave open: figures, and the list of floors. */
  const facts: Record<string, ReactNode> = {
    level: OPENING_LEVEL,
    top: LEVELS,
    altitude: data(`${figure(lang, altitudeOf(OPENING_LEVEL))} m`),
    near: data(`${figure(lang, horizonOf(OPENING_LEVEL))} km`),
    far: data(`${figure(lang, horizonOf(LEVELS))} km`),
    zones: (
      <ul className="faq-zones">
        {ZONES.map((zone) => (
          <li key={zone.id}>
            {data(span(zone.from, zone.to))}
            <span>{zones[zone.id].name}</span>
          </li>
        ))}
        <li>
          {data(copy.parkingLevels)}
          <span>{copy.parking}</span>
        </li>
        <li>
          {data("−4")}
          <span>{copy.spa}</span>
        </li>
      </ul>
    ),
  };

  return (
    <section id="questions" className="faq" data-chapter data-tone="light" aria-labelledby={heading ? "faq-title" : undefined} aria-label={heading ? undefined : copy.eyebrow}>
      <Tabs.Root
        className="faq-grid"
        value={topic}
        onValueChange={(value) => setTopic(String(value))}
      >
        <figure className="faq-photo">
          <Image
            src="/images/renders/tower-pines-soft.webp"
            alt={copy.photo}
            width={1086}
            height={1448}
            quality={92}
            sizes="(min-width: 64rem) 46vw, 100vw"
          />
          <RenderNote />
        </figure>

        <div className="faq-head">
          {heading ? (
            <MaskedHeading id="faq-title" className="faq-title" as={as}>
              <Title of={copy.title} />
            </MaskedHeading>
          ) : null}

          <Tabs.List className="faq-topics" aria-label={copy.topicsLabel}>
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
                    <Accordion.Header className="faq-q" render={heading ? <h3 /> : <h2 />}>
                      <Accordion.Trigger className="faq-trigger">
                        <span>{entry.q}</span>
                        <Plus className="faq-mark" size={18} strokeWidth={1.25} aria-hidden />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Panel className="faq-panel">
                      <div className="faq-a">{fill(entry.a, facts)}</div>
                    </Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </Tabs.Panel>
          ))}
        </div>

        <p className="faq-more">
          <span>{copy.unanswered}</span>
          <LocalLink href="/contact" className="faq-link">
            {copy.write}
            <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden />
          </LocalLink>
          <RefundLink />
        </p>
      </Tabs.Root>
    </section>
  );
}
