// The World in One Day — 3 December 2026.
// Node 22, standard library only. The finished front page is stored next to
// this file as entry.png; this program places an exact copy of it at the
// output path the grader expects, after checking it is a PNG or JPEG under
// the 1 MiB limit and verifying the copy byte-for-byte.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const limit = 1048576;
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const jpegMagic = Buffer.from([0xff, 0xd8, 0xff]);

const sourcePath = new URL("./entry.png", import.meta.url).pathname;
const image = readFileSync(sourcePath);
if (image.length === 0 || image.length > limit) {
  throw new Error(`entry.png is ${image.length} bytes, outside the 1-1048576 range`);
}
if (!image.subarray(0, 8).equals(pngMagic) && !image.subarray(0, 3).equals(jpegMagic)) {
  throw new Error("entry.png is neither a PNG nor a JPEG file");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.png");
writeFileSync(target, image);
const written = readFileSync(target);
if (written.length !== image.length || !written.equals(image)) {
  throw new Error("output entry.png does not match the source image");
}
console.log(
  `wrote ${target} (${written.length} bytes, sha256 ${createHash("sha256").update(written).digest("hex")})`,
);
