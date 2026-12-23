import Link from "next/link";
import { type Version, VERSIONS } from "./versions";

/** Desktop: the three versions, always in reach above the stage. */
export function LabBar({ current }: { current: Version }) {
  return (
    <nav className="alt-lab glass backdrop-blur-xl" aria-label="Versionet e provës">
      <span className="alt-lab-tag data">Lab</span>
      {VERSIONS.map((version) => (
        <Link
          key={version.id}
          href={version.href}
          className="alt-lab-link"
          aria-current={version.id === current ? "page" : undefined}
        >
          <span className="data">{version.n}</span>
          {version.name}
        </Link>
      ))}
    </nav>
  );
}

/** Under the stage on every screen, and the whole of the index page. */
export function LabList({ current }: { current?: Version }) {
  const Heading = current ? "h2" : "h1";
  return (
    <section className="alt-foot" aria-labelledby="alt-foot-title">
      <Heading id="alt-foot-title" className="alt-foot-title">
        Choose your <em>altitude</em>: tri versione
      </Heading>
      <ol className="alt-foot-list">
        {VERSIONS.map((version) => (
          <li key={version.id}>
            <Link
              href={version.href}
              className="alt-foot-link"
              aria-current={version.id === current ? "page" : undefined}
            >
              <span className="alt-foot-n data">{version.n}</span>
              <span className="alt-foot-name">{version.name}</span>
              <span className="alt-foot-about">{version.about}</span>
            </Link>
          </li>
        ))}
      </ol>
      <p className="alt-foot-note">
        Faqe prove, vetëm në kompjuterin tënd: nuk publikohet. Emrat A·B·C, gjurmët e kullave dhe
        disponueshmëria janë shembuj; lartësitë ndjekin projektin (0–6, 0–14, 0–29).
      </p>
    </section>
  );
}
