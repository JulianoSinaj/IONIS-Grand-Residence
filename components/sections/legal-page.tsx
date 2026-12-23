import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Fresh } from "@/components/providers/fresh";
import { Curtain } from "@/components/sections/curtain";
import { Hero } from "@/components/sections/hero";
import { LegalIndex } from "@/components/ui/legal-index";
import { LocalLink } from "@/components/ui/local-link";
import { MaskedHeading } from "@/components/ui/masked-heading";
import { currentCopy, currentLang } from "@/lib/copy";
import type { Legal } from "@/lib/copy/en";
import { fill, say, Title } from "@/lib/copy/words";

type LegalPageProps = {
  /** Prefix of the anchors on this page. */
  id: string;
  words: Legal;
  photo: { src: string; position?: string };
  /** Day the text last changed, as "2026-12-23". Shown over the title. */
  updated?: string;
  /** What `{names}` in the clauses stand for. */
  values?: Record<string, ReactNode>;
  /** A line under the lead, for what a reader must know first. */
  note?: ReactNode;
  /** What a clause carries besides words, by its id: a table, a control. Set under its text. */
  parts?: Record<string, ReactNode>;
  /** Further parts of the document, after the last clause. */
  children?: ReactNode;
};

/**
 * A page that is a document: one photograph, then numbered clauses beside a
 * list of contents that follows the reader. Each clause opens with the sentence
 * that matters, set larger, and the detail under it.
 */
export async function LegalPage({ id, words, photo, updated, values = {}, note, parts = {}, children }: LegalPageProps) {
  const { legal, faq } = await currentCopy();
  const lang = await currentLang();
  const eyebrow = updated
    ? say(legal.updated, {
        date: new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(updated)),
      })
    : undefined;
  const clauses = words.clauses.map((clause) => ({ ...clause, anchor: `${id}-${clause.id}` }));

  return (
    <Fresh>
      <main id="content" className="legal-page" tabIndex={-1}>
        <Hero
          id={`${id}-top`}
          eyebrow={eyebrow}
          title={<Title of={words.title} />}
          photo={{ ...photo, alt: words.alt }}
        />

        <section className="legal-doc" data-chapter data-tone="light" aria-labelledby={`${id}-title`}>
          <MaskedHeading id={`${id}-title`} className="legal-title">
            <Title of={words.heading} />
          </MaskedHeading>
          <div className="legal-lead">
            <p>{words.lead}</p>
            {note ? <p className="legal-note">{note}</p> : null}
          </div>

          <LegalIndex label={legal.contents} entries={clauses.map(({ anchor, title }) => ({ anchor, title }))} />

          <div className="legal-body">
            <ol className="legal-clauses">
              {clauses.map((clause, i) => (
                <li key={clause.id} id={clause.anchor} className="legal-clause">
                  <span className="legal-number" aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3 className="legal-clause-title">{clause.title}</h3>
                  <p className="legal-gist">{fill(clause.gist, values)}</p>
                  {clause.rows ? (
                    <dl className="legal-rows">
                      {clause.rows.map((row) => (
                        <div key={row.term}>
                          <dt>{fill(row.term, values)}</dt>
                          <dd>
                            {fill(row.text, values)}
                            {row.law ? <span className="legal-law">{row.law}</span> : null}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {clause.text.map((line) => (
                    <p key={line} className="legal-text">
                      {fill(line, values)}
                    </p>
                  ))}
                  {parts[clause.id]}
                </li>
              ))}
            </ol>
            {children}

            <p className="legal-more">
              <span>{legal.ask}</span>
              <LocalLink href="/contact" className="legal-link">
                {faq.write}
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden />
              </LocalLink>
            </p>
          </div>
        </section>
        <Curtain />
      </main>
    </Fresh>
  );
}
