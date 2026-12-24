/**
 * The picture shown when a link is shared, one for each language, written to
 * public/images/share. The base has the name and the tower; only the line
 * under them is set here, in the site's own Montserrat, by an installed Chrome
 * (set CHROME to use another path).
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const at = (path) => new URL(path, import.meta.url);

const LINES = {
  sq: "29 kate në bregdetin e Vlorës",
  en: "A 29-story landmark on the Vlora waterfront",
  it: "29 piani sul lungomare di Valona",
  fr: "29 étages sur le front de mer de Vlora",
  es: "29 plantas en el paseo marítimo de Vlora",
  de: "29 Etagen an der Uferpromenade von Vlora",
};

const page = (lang, line) => `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
@font-face { font-family: M; src: url("${at("../app/fonts/montserrat-latin.woff2")}"); font-weight: 100 900; }
body { margin: 0; width: 1200px; height: 630px; background: url("${at("./assets/share-base.png")}"); }
p { position: absolute; left: 70px; top: 545px; margin: 0; font: 400 20px/1.4 M; color: #f4efe6; }
</style><p>${line}</p></html>`;

const work = mkdtempSync(join(tmpdir(), "ionis-share-"));
mkdirSync(at("../public/images/share"), { recursive: true });
try {
  for (const [lang, line] of Object.entries(LINES)) {
    const [html, png] = [join(work, `${lang}.html`), join(work, `${lang}.png`)];
    writeFileSync(html, page(lang, line));
    execFileSync(
      CHROME,
      ["--headless", "--hide-scrollbars", "--allow-file-access-from-files", `--user-data-dir=${join(work, "profile")}`, "--window-size=1200,630", "--virtual-time-budget=2000", `--screenshot=${png}`, html],
      { stdio: "ignore", timeout: 60_000 },
    );
    await sharp(png)
      .resize(1200, 630)
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(fileURLToPath(at(`../public/images/share/${lang}.jpg`)));
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
console.log(`${Object.keys(LINES).length} share pictures`);
