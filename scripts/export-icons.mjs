// Exports app icons from the master emblem SVGs.
// Run: node scripts/export-icons.mjs
import sharp from "sharp";
import { copyFile, readFile, writeFile, mkdir } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const p = (rel) => new URL(rel, root);

const favicon = await readFile(p("assets/brand/favicon.svg"));
const emblem = await readFile(p("assets/brand/emblem.svg"));

/** Emblem centred on a square canvas with padding. */
async function square(svg, size, { bg = { r: 255, g: 255, b: 255, alpha: 0 }, pad = 0.1 } = {}) {
  const inner = Math.round(size * (1 - pad * 2));
  const art = await sharp(svg, { density: 600 }).resize(inner, inner, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: art, gravity: "center" }])
    .png()
    .toBuffer();
}

/** Minimal ICO writer with embedded PNGs. */
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const entries = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...entries, ...pngs.map((x) => x.buf)]);
}

await mkdir(p("public/brand"), { recursive: true });

const white = { r: 255, g: 255, b: 255, alpha: 1 };
const sizes = [16, 32, 48];
const icoPngs = await Promise.all(sizes.map(async (size) => ({ size, buf: await square(favicon, size, { pad: 0.02 }) })));
await writeFile(p("src/app/favicon.ico"), ico(icoPngs));
await copyFile(p("assets/brand/favicon.svg"), p("src/app/icon.svg"));
await writeFile(p("src/app/apple-icon.png"), await square(emblem, 180, { bg: white, pad: 0.12 }));
await writeFile(p("public/brand/icon-192.png"), await square(emblem, 192, { bg: white, pad: 0.12 }));
await writeFile(p("public/brand/icon-512.png"), await square(emblem, 512, { bg: white, pad: 0.12 }));
await writeFile(p("public/brand/emblem-1024.png"), await square(emblem, 1024, { pad: 0.04 }));
for (const f of ["emblem.svg", "emblem-white.svg", "emblem-mono-navy.svg"]) {
  await copyFile(p(`assets/brand/${f}`), p(`public/brand/${f}`));
}
console.log("Icons exported.");
