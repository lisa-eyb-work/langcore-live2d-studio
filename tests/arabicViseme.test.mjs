import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARABIC_VISEME_SHAPES,
  blendMouthShapes,
  calibrateFromSamples,
  classifyArabicViseme,
  defaultCalibration,
  detectClosure,
  featuresFromSpectrum,
  shapeOpening,
} from '../src/engine/arabicViseme.ts';

const BIN_HZ = 21.53; // 44100 / 2048

function spectrum(peaks) {
  const mags = new Float32Array(512);
  for (const [hz, level] of peaks) {
    const bin = Math.round(hz / BIN_HZ);
    for (let d = -2; d <= 2; d++) {
      const i = bin + d;
      if (i > 0 && i < mags.length) mags[i] = Math.max(mags[i], level * (1 - Math.abs(d) * 0.25));
    }
  }
  return mags;
}

const feat = (peaks, rms = 0.12, zcr = 0.1) =>
  featuresFromSpectrum({ magnitudes: spectrum(peaks), sampleRate: 44100, binHz: BIN_HZ }, rms, zcr);

test('every viseme only uses parameters the rig exposes', () => {
  const allowed = new Set(['open', 'form', 'funnel', 'pucker', 'x']);
  for (const [id, shape] of Object.entries(ARABIC_VISEME_SHAPES)) {
    for (const key of Object.keys(shape)) assert.ok(allowed.has(key), `${id}.${key}`);
    assert.ok(shape.open >= 0 && shape.open <= 1, `${id}.open`);
    assert.ok(shape.form >= -1 && shape.form <= 1, `${id}.form`);
  }
});

test('silence and room tone rest', () => {
  assert.equal(classifyArabicViseme(feat([], 0, 0)), 'REST');
  assert.equal(classifyArabicViseme(feat([[300, 0.4]], 0.01, 0.05)), 'REST');
});

test('fatha, kasra and damma are told apart by their formants', () => {
  assert.equal(classifyArabicViseme(feat([[750, 1], [1250, 0.7]])), 'AA');
  assert.equal(classifyArabicViseme(feat([[300, 1], [2200, 0.8]])), 'II');
  assert.equal(classifyArabicViseme(feat([[330, 1], [820, 0.8]])), 'UU');
});

test('sibilants and breathy fricatives read as fricative', () => {
  assert.equal(classifyArabicViseme(feat([[6000, 1], [7000, 0.9]], 0.15, 0.35)), 'FRICATIVE');
  assert.equal(classifyArabicViseme(feat([[1800, 0.5]], 0.08, 0.4)), 'FRICATIVE');
});

test('labial closure is detected from the envelope, not the spectrum', () => {
  assert.equal(detectClosure(0.14, 0.01, 6), true);
  assert.equal(detectClosure(0.14, 0.12, 6), false);
  assert.equal(detectClosure(0.14, 0.01, 1), false);
  assert.equal(detectClosure(0.01, 0.001, 9), false);
});

test('the closed viseme really closes the mouth', () => {
  assert.ok(ARABIC_VISEME_SHAPES.LABIAL.open < 0.05);
  assert.ok(ARABIC_VISEME_SHAPES.REST.open === 0);
  assert.ok(ARABIC_VISEME_SHAPES.AA.open > ARABIC_VISEME_SHAPES.II.open);
});

test('blending stays inside the rig ranges', () => {
  const mid = blendMouthShapes(ARABIC_VISEME_SHAPES.REST, ARABIC_VISEME_SHAPES.UU, 0.5);
  assert.ok(mid.open > 0 && mid.open < 0.4);
  assert.ok(mid.pucker > 0.3 && mid.pucker < 0.9);
  assert.equal(blendMouthShapes(ARABIC_VISEME_SHAPES.REST, ARABIC_VISEME_SHAPES.AA, 5).open, 0.85);
});

test('calibration turns a quiet voice into a usable mouth curve', () => {
  const samples = [];
  for (let i = 0; i < 200; i++) samples.push(0.004 + Math.random() * 0.003);
  for (let i = 0; i < 200; i++) samples.push(0.02 + Math.random() * 0.05);
  const cal = calibrateFromSamples(samples);
  assert.ok(cal.gate > 0.004 && cal.gate < 0.05, `gate ${cal.gate}`);
  assert.ok(cal.gain >= 2);
  assert.equal(shapeOpening(cal.gate * 0.5, cal), 0);
  assert.ok(shapeOpening(0.5, cal) === 1);
});

test('calibration keeps the previous settings when there is not enough audio', () => {
  const prev = defaultCalibration();
  assert.deepEqual(calibrateFromSamples([0.01, 0.02], prev), prev);
});
