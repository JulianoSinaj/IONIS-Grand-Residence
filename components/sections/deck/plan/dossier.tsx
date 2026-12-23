"use client";

import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import type { ReactNode } from "react";
import { useCopy } from "@/components/copy/copy-provider";
import { useDeckWords } from "@/components/sections/deck/words";
import { LocalLink } from "@/components/ui/local-link";
import { Magnetic } from "@/components/ui/magnetic";
import { RefundLink } from "@/components/ui/refund-link";
import { StatusMark } from "@/components/ui/status-mark";
import { compassIndex, nearestAvailable, type Unit, zoneOf } from "@/lib/building";
import { say } from "@/lib/copy/words";
import { onBearing } from "@/lib/plan/geometry";
import { plateOf } from "@/lib/plan/plates";

type DossierProps = {
  unit: Unit;
  /** The heading and close control, supplied by whichever container holds it. */
  heading: ReactNode;
  close: ReactNode;
  onSee: (unit: Unit) => void;
};

/** One residence on one sheet of glass. Shared by the side panel and the phone sheet. */
export function Dossier({ unit, heading, close, onSee }: DossierProps) {
  const { copy: deck, altitude } = useDeckWords();
  const copy = useCopy("plan");
  const zone = zoneOf(unit.level);
  const plan = plateOf(zone.id).units.find(({ position }) => position === unit.position);
  if (!plan) return null;

  return (
    <div className="dossier outline-none" tabIndex={-1} data-dossier>
      <header className="dossier-head">
        {heading}
        <p className="dossier-state" data-status={unit.status}>
          <StatusMark status={unit.status} />
          {deck.status[unit.status]}
          <span className="dossier-sample">{deck.sample}</span>
        </p>
        {close}
      </header>
      <p className="dossier-type">{deck.typology[unit.typology]}</p>

      <dl className="dossier-rows data">
        <div>
          <dt>{copy.floor}</dt>
          <dd>{say(copy.floorValue, { level: unit.level, zone: deck.zones[zone.id].short })}</dd>
        </div>
        <div>
          <dt>{copy.altitude}</dt>
          <dd>{altitude(unit.level)} m</dd>
        </div>
      </dl>

      <div className="dossier-view">
        <Dial bearing={unit.bearing} spread={unit.spread} />
        <p>
          <b>
            {unit.bearing}° {deck.compass.split(" ")[compassIndex(unit.bearing)]}
          </b>
          {say(copy.openView, { spread: unit.spread })}
        </p>
      </div>

      <Proportions interior={plan.interior} terrace={plan.terrace} />
      <Action unit={unit} onSee={onSee} />
    </div>
  );
}

/** Interior against terrace, drawn to scale. */
function Proportions({ interior, terrace }: { interior: number; terrace: number }) {
  const copy = useCopy("plan");
  return (
    <div className="dossier-areas">
      <p className="dossier-areas-label">{copy.layout}</p>
      <div className="dossier-bar" aria-hidden="true">
        <i style={{ flexGrow: interior }} />
        <i style={{ flexGrow: terrace }} data-part="terrace" />
      </div>
      <dl>
        <div style={{ flexGrow: interior }}>
          <dt>{copy.interior}</dt>
          <dd>{interior} m²</dd>
        </div>
        <div style={{ flexGrow: terrace }}>
          <dt>{copy.terrace}</dt>
          <dd>{terrace} m²</dd>
        </div>
      </dl>
    </div>
  );
}

/** North up, with the width of the view as a lit sector. */
function Dial({ bearing, spread }: { bearing: number; spread: number }) {
  const { compass } = useCopy("deck");
  // `onBearing` is turned for the sheet; on this dial north is at the top.
  const at = (degrees: number, radius: number) =>
    onBearing([0, 0], radius, degrees + 45).map((value) => value.toFixed(2)).join(" ");
  const [from, to] = [bearing - spread / 2, bearing + spread / 2];
  return (
    <svg viewBox="-56 -56 112 112" className="dial" aria-hidden="true" focusable="false">
      <circle r="46" className="dial-line" />
      <path className="dial-sector" d={`M0 0L${at(from, 46)}A46 46 0 ${spread > 180 ? 1 : 0} 1 ${at(to, 46)}Z`} />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((degrees) => (
        <path key={degrees} className="dial-line" d={`M${at(degrees, 46)}L${at(degrees, degrees % 90 ? 42 : 38)}`} />
      ))}
      <path className="dial-needle" d={`M0 0L${at(bearing, 46)}`} />
      <circle r="2.6" className="dial-pin" />
      <text y="-26" textAnchor="middle" className="dial-north">
        {compass.split(" ")[0]}
      </text>
    </svg>
  );
}

function Action({ unit, onSee }: { unit: Unit; onSee: (unit: Unit) => void }) {
  const copy = useCopy("plan");
  const deck = useCopy("deck");
  if (unit.status === "available") {
    return (
      <div className="dossier-ask">
        <Magnetic className="dossier-pull" pull={0.16}>
          <LocalLink
            href={`/contact?residence=${unit.code}`}
            className="pill pill-solid dossier-pill"
            aria-label={`${copy.request}: ${unit.code}, ${deck.typology[unit.typology]}`}
          >
            {copy.request}
            <ArrowUpRight className="pill-arrow" size={16} strokeWidth={1.75} aria-hidden />
          </LocalLink>
        </Magnetic>
        <RefundLink />
      </div>
    );
  }
  const next = nearestAvailable(unit);
  if (!next) return <p className="dossier-none">{copy.noOther}</p>;
  const see = say(copy.see, { code: next.code });
  return (
    <button
      type="button"
      className="pill pill-glass glass dossier-pill"
      aria-label={`${see}: ${deck.typology[next.typology]}, ${deck.level} ${next.level}`}
      onClick={() => onSee(next)}
    >
      {see}
      <ArrowRight className="pill-arrow-right" size={16} strokeWidth={1.75} aria-hidden />
    </button>
  );
}

export const CloseMark = () => <X size={18} strokeWidth={1.75} aria-hidden />;
