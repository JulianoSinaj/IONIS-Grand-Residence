import { Fragment } from "react";
import { STORED } from "@/lib/cookies";
import { currentCopy } from "@/lib/copy";

const GROUPS = ["necessary", "analytics", "marketing"] as const;

/** Text in [brackets] is still to be confirmed and is marked, as on the other legal pages. */
function Value({ children: text }: { children: string }) {
  // Long names break after an underscore, never inside a word.
  const parts = text.split(/(?<=_)/).map((part, i) => (
    <Fragment key={i}>
      {i > 0 ? <wbr /> : null}
      {part}
    </Fragment>
  ));
  return text.startsWith("[") ? <mark className="legal-gap">{parts}</mark> : parts;
}

/**
 * One table, three categories. On phones each row becomes a small block with its
 * column names beside it; the roles are written out because browsers drop a
 * table's meaning once its `display` changes.
 */
export async function CookieTable() {
  const { cookiePolicy, cookies } = await currentCopy();
  const words = cookiePolicy.table;
  return (
    <table className="cookie-table" role="table">
      <caption className="sr-only">{words.caption}</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th scope="col" role="columnheader">{words.name}</th>
          <th scope="col" role="columnheader">{words.purpose}</th>
          <th scope="col" role="columnheader">{words.provider}</th>
          <th scope="col" role="columnheader">{words.duration}</th>
        </tr>
      </thead>
      {GROUPS.map((group) => (
        <tbody key={group} role="rowgroup">
          <tr role="row">
            <th scope="rowgroup" role="rowheader" colSpan={4} className="cookie-table-group">
              <span>{group === "necessary" ? words.necessary : cookies[group].name}</span>
              <small>{group === "necessary" ? words.inUse : words.notInUse}</small>
            </th>
          </tr>
          {STORED[group].map((entry) => (
            <tr key={entry.name} role="row">
              <th scope="row" role="rowheader">
                <span className="cookie-table-name" translate="no">
                  <Value>{entry.name}</Value>
                </span>
                <small>{words.kinds[entry.kind]}</small>
              </th>
              <td role="cell" data-label={words.purpose}>{words.purposes[entry.purpose]}</td>
              <td role="cell" data-label={words.provider}>
                <Value>{entry.provider ?? words.lasts.unknown}</Value>
              </td>
              <td role="cell" data-label={words.duration}>
                <Value>{words.lasts[entry.lasts]}</Value>
              </td>
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
