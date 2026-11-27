// makefun-png-squeeze entry: decode once, screen every lossless form, then recompress the winning rows harder.
// The form screen and PNG codec come from the kit's own MIT code in vendor/; the extra deflate search is this entry.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { constants, deflateSync } from 'node:zlib';
import { decodePng } from './vendor/png.mjs';
import { formsOf, filtered, pngOfForm } from './vendor/scale.mjs';

const IN = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Four zlib strategies at the two highest levels. Deterministic, and far cheaper than a general optimal parse.
const SETTINGS = [];
for (const level of [9, 8]) {
  for (const strategy of [
    constants.Z_DEFAULT_STRATEGY,
    constants.Z_FILTERED,
    constants.Z_HUFFMAN_ONLY,
    constants.Z_RLE,
  ]) {
    SETTINGS.push({ level, strategy, memLevel: 9, windowBits: 15 });
  }
}

function compressRows(rows) {
  let best = null;
  for (const setting of SETTINGS) {
    const stream = deflateSync(rows, setting);
    if (best === null || stream.length < best.length) best = stream;
  }
  return new Uint8Array(best.buffer, best.byteOffset, best.length);
}

function formChunks(form) {
  return (form.plte === null ? 0 : 12 + form.plte.length) + (form.trns === null ? 0 : 12 + form.trns.length);
}

function choose(image) {
  let best = null;
  for (const form of formsOf(image.rgba)) {
    for (const choice of form.filters) {
      const rows = filtered(form.samples, image.width, image.height, form.bpp, choice);
      const idat = compressRows(rows);
      const bytes = idat.length + formChunks(form);
      if (best === null || bytes < best.bytes) best = { form, idat, bytes };
    }
  }
  return best;
}

for (const id of readdirSync(IN).sort()) {
  const image = decodePng(new Uint8Array(readFileSync(join(IN, id, 'image.png'))));
  if (!image.ok) throw new Error(`${id}/image.png: ${image.why}`);

  const best = choose(image);
  const png = pngOfForm(image.width, image.height, best.form, best.idat);

  mkdirSync(join(OUT, id), { recursive: true });
  writeFileSync(join(OUT, id, 'image.png'), png);
}
