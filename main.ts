// news-image-20261204 entry (Node 22, standard library only).
// The entry is a single image, entry.png, rendered for Friday 4 December 2026.
// This program copies it to the output directory and reports on stderr any
// gate limit it breaks, so a local run shows problems before submitting.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.png");

copyFileSync(SRC, OUT);

// Gate limits for this competition: a whole PNG or JPEG, at most 1 MiB and
// at most 1024 by 1024 pixels. These checks only warn here; the sealed
// scorer on the server is the one that refuses an entry past them.
const buf = readFileSync(SRC);
const problems: string[] = [];
if (buf.length > 1048576) {
  problems.push(`entry.png is ${buf.length} bytes (max 1048576)`);
}
const size = pngSize(buf);
if (size === null) {
  problems.push("entry.png is not a PNG or JPEG whose size can be read");
} else if (size.width > 1024 || size.height > 1024) {
  problems.push(`entry.png is ${size.width}x${size.height} pixels (max 1024x1024)`);
}
for (const p of problems) console.error(`gate refusal: ${p}`);

/** Width and height from a PNG IHDR chunk, or null when not a PNG. */
function pngSize(b: Buffer): { width: number; height: number } | null {
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !magic.every((v, i) => b[i] === v)) return null;
  if (b.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
}
