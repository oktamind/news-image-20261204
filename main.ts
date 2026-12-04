// main.ts — news-image-20261204 (Node 22, standard library only).
// The entry image is the entry.png beside this file; the program copies
// those exact bytes to /output/entry.png. No network, no drawing, no
// randomness: two runs write identical bytes. Deterministic by design:
// the same entry.png bytes go out on every run. Outside the grader's
// container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(root, "entry.png");

const buf = readFileSync(src);
const pngSignature = buf.subarray(0, 8).toString("hex");
const ihdrTag = buf.subarray(12, 16).toString("ascii");
if (
  buf.length < 33 ||
  pngSignature !== "89504e470d0a1a0a" ||
  ihdrTag !== "IHDR"
) {
  throw new Error("entry.png is not a PNG");
}
if (buf.length > 1048576) {
  throw new Error(`entry.png is ${buf.length} bytes, over the 1 MiB cap`);
}
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
