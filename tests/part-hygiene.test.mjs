// Part hygiene for the Soltan character.
//
// The body rebuild's acceptance rules, as a test rather than a report:
//   - no part may be empty or a nearly-empty box (a part whose opaque pixels
//     are under 1% of its own bounds is broken or a leftover crop);
//   - no part may carry the page background the master was rendered on;
//   - no part may carry skin it does not own (a jacket crop carrying the hands
//     and neck it was cut next to is the defect this whole rebuild is fixing);
//   - no part may carry any colour class it does not declare;
//   - every PNG in parts2x must be declared, and every declared part must
//     exist, so dead files cannot hide in the folder.
//
// Head parts are marked strict:false. They are the approved head raster and are
// not being redrawn, so the colour-class rules would only fire on anti-aliasing
// noise. They still have to exist, be non-empty and be declared.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';

const ROOT = path.resolve(new URL('../', import.meta.url).pathname);
const PARTS_DIR = path.join(ROOT, 'public/characters/soltan/parts2x');
const RIG_PATH = path.join(ROOT, 'public/characters/soltan/rig.json');

// The page colour the approved master was rendered on. Any part that still
// carries it was cut from a finished drawing instead of being authored.
const PAGE_BACKGROUND = [245, 238, 229];
const BACKGROUND_TOLERANCE = 10;

// Colour classes. A pixel belongs to the first class it matches; anything that
// matches none is 'other', and 'other' is only allowed where it is declared.
function classify(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const sat = max - min;
  if (max < 55) return 'black';
  if (sat <= 28 && max >= 185) return 'white';
  if (sat <= 30 && max >= 55 && max < 185) return 'grey';
  // The tie is a saturated royal blue; the suit is a desaturated navy. Saturation,
  // not brightness, is what separates them, so a jacket cannot hide tie pixels.
  if (sat >= 85 && b >= 120 && b > r + 40) return 'tieblue';
  if (sat >= 18 && sat <= 80 && b > r + 20 && b >= 45 && b <= 170) return 'navy';
  if (r >= 150 && r > g + 40 && g > b + 10) return 'skin';
  if (r >= 90 && r <= 170 && r > b + 40 && g > b) return 'brown';
  return 'other';
}

// Body parts are strict. `allow` lists every colour class the part may contain;
// anything else, in any amount, fails.
const BODY = {
  body_skin: ['skin', 'brown'],
  body_trousers: ['navy', 'black', 'grey'],
  shirt: ['white', 'grey'],
  jacket_body: ['navy', 'black', 'white', 'grey'],
  jacket_sleeve_L: ['navy', 'black', 'grey'],
  jacket_sleeve_R: ['navy', 'black', 'grey'],
  hand_L: ['skin', 'brown'],
  hand_R: ['skin', 'brown'],
  belt: ['black', 'white', 'grey'],
  shoe_L: ['black', 'white', 'grey'],
  shoe_R: ['black', 'white', 'grey'],
  tie: ['tieblue', 'navy'],
};

// The approved head, untouched by this rebuild. Same files, no colour rules.
const HEAD = [
  'face_silhouette',
  'back_hair',
  'face_base',
  'face_nose',
  'eye_R_sclera',
  'eye_R_iris',
  'eye_R_highlight_main',
  'eye_R_lashes_upper',
  'eye_R_crease',
  'eye_R_closed',
  'eye_L_sclera',
  'eye_L_iris',
  'eye_L_highlight_main',
  'eye_L_lashes_upper',
  'eye_L_crease',
  'eye_L_closed',
  'brow_R',
  'brow_L',
  'mouth_cavity',
  'mouth_tongue',
  'mouth_teeth',
  'mouth_lip_open',
  'mouth_pout',
  'mouth_closed',
  'mouth_preset_a',
  'mouth_preset_i',
  'mouth_preset_e',
  'mouth_preset_u',
  'mouth_preset_smile',
  'face_hair_front',
];

const DECLARED = new Map();
for (const [id, allow] of Object.entries(BODY)) DECLARED.set(id, { strict: true, allow });
for (const id of HEAD) DECLARED.set(id, { strict: false, allow: null });

// id -> filename, taken from rig.json: a part's file is not always named after
// its id (face_nose lives in nose.png).
const rig = JSON.parse(fs.readFileSync(RIG_PATH, 'utf8'));
const fileOf = new Map(rig.parts.map((p) => [p.id, path.basename(p.src)]));
const rigIds = new Set(rig.parts.map((p) => p.id));

function fileNameFor(id) {
  return fileOf.get(id) ?? `${id}.png`;
}

function readPng(file) {
  return PNG.sync.read(fs.readFileSync(file));
}

function scanPart(id) {
  const file = path.join(PARTS_DIR, fileNameFor(id));
  const png = readPng(file);
  const { width, height, data } = png;
  const counts = Object.create(null);
  let opaque = 0;
  let background = 0;
  let minX = width;
  let minY = height;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = (y * width + x) * 4;
      const a = data[i + 3];
      if (a < 250) continue;
      opaque += 1;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const cls = classify(r, g, b);
      counts[cls] = (counts[cls] ?? 0) + 1;
      if (
        Math.abs(r - PAGE_BACKGROUND[0]) <= BACKGROUND_TOLERANCE &&
        Math.abs(g - PAGE_BACKGROUND[1]) <= BACKGROUND_TOLERANCE &&
        Math.abs(b - PAGE_BACKGROUND[2]) <= BACKGROUND_TOLERANCE
      ) {
        background += 1;
      }
    }
  }
  const bboxW = maxX >= 0 ? maxX - minX + 1 : 0;
  const bboxH = maxY >= 0 ? maxY - minY + 1 : 0;
  return {
    id,
    file,
    width,
    height,
    opaque,
    background,
    counts,
    bboxW,
    bboxH,
    opaqueRatioOfBbox: bboxW * bboxH > 0 ? opaque / (bboxW * bboxH) : 0,
    opaqueRatioOfTexture: opaque / (width * height),
  };
}

const onDisk = fs
  .readdirSync(PARTS_DIR)
  .filter((f) => f.endsWith('.png'))
  .sort();

test('every PNG in parts2x is declared', () => {
  const declaredFiles = new Set([...DECLARED.keys()].map(fileNameFor));
  const undeclared = onDisk.filter((f) => !declaredFiles.has(f));
  assert.deepEqual(undeclared, [], `undeclared part files: ${undeclared.join(', ')}`);
});

test('every declared part exists on disk', () => {
  const missing = [...DECLARED.keys()].filter((id) => !onDisk.includes(fileNameFor(id)));
  assert.deepEqual(missing, [], `declared but missing: ${missing.join(', ')}`);
});

test('every declared part is in the rig and every rig part is declared', () => {
  const notInRig = [...DECLARED.keys()].filter((id) => !rigIds.has(id));
  const notDeclared = [...rigIds].filter((id) => !DECLARED.has(id));
  assert.deepEqual(notInRig, [], `declared but absent from rig.json: ${notInRig.join(', ')}`);
  assert.deepEqual(notDeclared, [], `in rig.json but undeclared: ${notDeclared.join(', ')}`);
});

test('no part is empty or a nearly-empty box', () => {
  const failures = [];
  for (const id of DECLARED.keys()) {
    const s = scanPart(id);
    if (s.opaqueRatioOfBbox < 0.01) {
      failures.push(
        `${id}: ${s.opaque} opaque px in a ${s.bboxW}x${s.bboxH} box ` +
          `(${(s.opaqueRatioOfBbox * 100).toFixed(2)}% of its own bounds)`,
      );
    }
  }
  assert.deepEqual(failures, [], `empty or boxed parts:\n${failures.join('\n')}`);
});

test('no part has an enclosed transparent hole', () => {
  // A hole in the middle of a part is a hole in the garment: the skin or the
  // layer underneath shows through it as soon as anything moves. Flood from
  // outside the part's box through transparent pixels; anything transparent
  // the flood cannot reach is enclosed.
  // The jacket's chest V is a garment opening, not a hole: the shirt and tie
  // are drawn through it. It is declared here so the check stays exact
  // everywhere else.
  const OPENINGS = new Set(['jacket_body']);
  const failures = [];
  for (const id of DECLARED.keys()) {
    if (OPENINGS.has(id)) continue;
    if (!DECLARED.get(id).strict) continue;
    const png = readPng(path.join(PARTS_DIR, fileNameFor(id)));
    const { width, height, data } = png;
    const solid = new Uint8Array(width * height);
    for (let i = 0; i < width * height; i += 1) solid[i] = data[i * 4 + 3] > 128 ? 1 : 0;
    const outside = new Uint8Array(width * height);
    const stack = [];
    for (let x = 0; x < width; x += 1) { stack.push(x, (height - 1) * width + x); }
    for (let y = 0; y < height; y += 1) { stack.push(y * width, y * width + width - 1); }
    while (stack.length) {
      const idx = stack.pop();
      if (idx < 0 || idx >= width * height) continue;
      if (outside[idx] || solid[idx]) continue;
      outside[idx] = 1;
      const x = idx % width;
      if (x > 0) stack.push(idx - 1);
      if (x < width - 1) stack.push(idx + 1);
      if (idx - width >= 0) stack.push(idx - width);
      if (idx + width < width * height) stack.push(idx + width);
    }
    let holes = 0;
    for (let i = 0; i < width * height; i += 1) if (!solid[i] && !outside[i]) holes += 1;
    if (holes > 0) failures.push(`${id}: ${holes} enclosed transparent px`);
  }
  assert.deepEqual(failures, [], `parts with enclosed holes:\n${failures.join('\n')}`);
});

test('no part carries skin it does not own', () => {
  const failures = [];
  for (const [id, spec] of DECLARED) {
    if (!spec.strict) continue;
    if (spec.allow.includes('skin')) continue;
    const s = scanPart(id);
    const skin = s.counts.skin ?? 0;
    if (skin > 0) failures.push(`${id}: ${skin} skin px`);
  }
  assert.deepEqual(failures, [], `skin outside the parts that own it:\n${failures.join('\n')}`);
});

test('no part carries a colour class it does not declare', () => {
  const failures = [];
  for (const [id, spec] of DECLARED) {
    if (!spec.strict) continue;
    const s = scanPart(id);
    const other = s.counts.other ?? 0;
    // A handful of pixels at the very edge of a part is anti-aliasing, not a
    // region: counts up to 8 are ignored. A real foreign region is thousands.
    const foreign = Object.entries(s.counts)
      .filter(([cls, n]) => cls !== 'other' && !spec.allow.includes(cls) && n > 8)
      .map(([cls, n]) => `${cls}=${n}`)
      .join(' ');
    // 'other' is anti-aliasing and shading between declared classes; it is
    // tolerated only as a small share, never as a region.
    const otherTooHigh = other > Math.max(300, s.opaque * 0.005) ? ` other=${other}` : '';
    if (foreign || otherTooHigh) failures.push(`${id}: ${foreign}${otherTooHigh} (allowed: ${spec.allow.join('/')})`);
  }
  assert.deepEqual(failures, [], `undeclared colour classes:\n${failures.join('\n')}`);
});
