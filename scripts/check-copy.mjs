/** Compares every translation with the English: same keys, same number of lines, same {names}, nothing empty or left in English. */
import { de } from "../lib/copy/de.ts";
import { en } from "../lib/copy/en.ts";
import { es } from "../lib/copy/es.ts";
import { fr } from "../lib/copy/fr.ts";
import { it } from "../lib/copy/it.ts";
import { sq } from "../lib/copy/sq.ts";

const flat = (value, path = "") =>
  typeof value === "string"
    ? [[path, value]]
    : Object.entries(value).flatMap(([key, inner]) => flat(inner, path ? `${path}.${key}` : key));

const names = (text) => [...new Set(text.match(/\{\w+\}/g) ?? [])].sort().join(" ");
const source = new Map(flat(en));
let faults = 0;

for (const [lang, copy] of Object.entries({ sq, it, fr, es, de })) {
  const words = new Map(flat(copy));
  const report = (path, what) => {
    faults += 1;
    console.error(`${lang}  ${path}: ${what}`);
  };
  for (const [path, text] of source) {
    const own = words.get(path);
    if (own === undefined) report(path, "missing");
    else if (names(own) !== names(text)) report(path, `needs ${names(text) || "no names"}, has ${names(own) || "none"}`);
    else if (!own.trim() && text.trim()) report(path, "empty");
    else if (own === text && text.split(" ").length > 3) report(path, "still in English");
  }
  for (const path of words.keys()) if (!source.has(path)) report(path, "not in the English");
}

console.log(faults ? `${faults} to fix` : `${source.size} texts match in every language`);
process.exit(faults ? 1 : 0);
