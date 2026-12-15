/**
 * Draws every raster icon from `app/icon.svg`, so the mark has one source.
 *
 * Output: `app/favicon.ico` (16, 32 and 48px), `app/apple-icon.png`, and the web
 * manifest's icons in `public/icons`.
 *
 * Run: npm run icons
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const mark = await readFile("app/icon.svg", "utf8");
/** Edge to edge, for platforms that cut their own shape. */
const square = mark.replace(' rx="96"', "");

const draw = (svg, size) => sharp(Buffer.from(svg)).resize(size, size);

/** An .ico is a small directory in front of ordinary PNG files. */
function ico(images) {
  const HEADER = 6;
  const ENTRY = 16;
  const directory = Buffer.alloc(HEADER + ENTRY * images.length);
  directory.writeUInt16LE(1, 2); // type: icon
  directory.writeUInt16LE(images.length, 4);
  let offset = directory.length;
  images.forEach(({ size, png }, index) => {
    const at = HEADER + ENTRY * index;
    directory.writeUInt8(size, at);
    directory.writeUInt8(size, at + 1);
    directory.writeUInt16LE(1, at + 4); // color planes
    directory.writeUInt16LE(32, at + 6); // bits per pixel
    directory.writeUInt32LE(png.length, at + 8);
    directory.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  return Buffer.concat([directory, ...images.map(({ png }) => png)]);
}

const favicons = await Promise.all(
  [16, 32, 48].map(async (size) => ({ size, png: await draw(mark, size).png().toBuffer() })),
);
await writeFile("app/favicon.ico", ico(favicons));

await mkdir("public/icons", { recursive: true });
for (const [svg, size, file] of [
  [square, 180, "app/apple-icon.png"],
  [mark, 192, "public/icons/icon-192.png"],
  [mark, 512, "public/icons/icon-512.png"],
  [square, 512, "public/icons/icon-maskable-512.png"],
]) {
  await draw(svg, size).png({ palette: true }).toFile(file);
}
