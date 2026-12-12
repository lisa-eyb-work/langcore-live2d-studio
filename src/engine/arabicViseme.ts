/**
 * Arabic viseme layer.
 *
 * The rig's mouth is a Live2D AIUEO set: five vowel presets over the parameters
 * ParamMouthOpenY / ParamMouthForm / ParamMouthFunnel / ParamMouthPucker /
 * ParamMouthX (plus cheek params that do not move the lips). Its mouth art is
 * six layers: cavity mask, tongue, upper teeth, open lip outline, rounded pout,
 * closed lip line.
 *
 * That set can express: how far the lips part, how wide the mouth is (form),
 * how rounded it is (funnel/pucker) and a small sideways shift. It cannot
 * express labiodental contact (ف), tongue-to-teeth, or lateral release — those
 * are approximated, not modelled.
 *
 * So the Arabic layer is a set of visemes built ONLY from the parameters that
 * exist, classified from the microphone spectrum, and smoothed with an explicit
 * closure path so م/ب land on a real closed mouth.
 */

export type ArabicVisemeId =
  | 'REST'
  | 'AA' // فتحة /a/
  | 'II' // كسرة /i/
  | 'UU' // ضمة /u/
  | 'BACK' // ق ع خ غ — deeper, further back
  | 'LATERAL' // ل — tongue up, slight smile
  | 'FRICATIVE' // س ش ص ث ف ح — narrow opening, no voicing
  | 'LABIAL'; // م ب — full closure

/** Only parameters this rig actually exposes. */
export interface MouthShapeTarget {
  open: number; // ParamMouthOpenY 0..1
  form: number; // ParamMouthForm -1..1
  funnel: number; // ParamMouthFunnel 0..1
  pucker: number; // ParamMouthPucker 0..1
  x: number; // ParamMouthX -1..1
}

export const ARABIC_VISEME_SHAPES: Record<ArabicVisemeId, MouthShapeTarget> = {
  REST: { open: 0, form: 0.25, funnel: 0, pucker: 0, x: 0 },
  AA: { open: 0.85, form: 0.3, funnel: 0.1, pucker: 0, x: 0 },
  II: { open: 0.3, form: 0.95, funnel: 0, pucker: 0, x: 0 },
  UU: { open: 0.38, form: -0.4, funnel: 0.55, pucker: 0.85, x: 0 },
  BACK: { open: 0.55, form: 0.0, funnel: 0.25, pucker: 0.1, x: 0 },
  LATERAL: { open: 0.32, form: 0.45, funnel: 0, pucker: 0, x: 0 },
  FRICATIVE: { open: 0.16, form: 0.35, funnel: 0.05, pucker: 0.15, x: 0 },
  LABIAL: { open: 0.02, form: 0.2, funnel: 0, pucker: 0.05, x: 0 },
};

export const ARABIC_VISEME_LABELS: Record<ArabicVisemeId, string> = {
  REST: 'سكون',
  AA: 'فتحة',
  II: 'كسرة',
  UU: 'ضمة',
  BACK: 'ق ع خ',
  LATERAL: 'لام',
  FRICATIVE: 'حروف صفيرية',
  LABIAL: 'ميم / باء',
};

export interface VisemeFeatures {
  /** Smoothed RMS 0..1 from the time domain. */
  rms: number;
  /** Zero crossing rate 0..1, high for unvoiced fricatives. */
  zcr: number;
  /** Spectral centroid in Hz. */
  centroidHz: number;
  /** First formant estimate in Hz. */
  f1Hz: number;
  /** Second formant estimate in Hz. */
  f2Hz: number;
  /** Share of energy above 4 kHz (س ش ص). */
  sibilance: number;
}

export interface SpectrumInput {
  /** Magnitude per bin, 0..1 (already normalised). */
  magnitudes: ArrayLike<number>;
  sampleRate: number;
  /** Bin width in Hz (sampleRate / fftSize). */
  binHz?: number;
}

function peakIn(magnitudes: ArrayLike<number>, binHz: number, loHz: number, hiHz: number): number {
  const lo = Math.max(1, Math.floor(loHz / binHz));
  const hi = Math.min(magnitudes.length - 1, Math.ceil(hiHz / binHz));
  let best = lo;
  let bestVal = -1;
  for (let i = lo; i <= hi; i++) {
    if (magnitudes[i] > bestVal) {
      bestVal = magnitudes[i];
      best = i;
    }
  }
  return best * binHz;
}

function bandEnergy(magnitudes: ArrayLike<number>, binHz: number, loHz: number, hiHz: number): number {
  const lo = Math.max(1, Math.floor(loHz / binHz));
  const hi = Math.min(magnitudes.length - 1, Math.ceil(hiHz / binHz));
  let sum = 0;
  for (let i = lo; i <= hi; i++) sum += magnitudes[i] * magnitudes[i];
  return sum;
}

/** Spectrum -> the features the Arabic classifier needs. Pure, so it is testable. */
export function featuresFromSpectrum(input: SpectrumInput, rms: number, zcr: number): VisemeFeatures {
  const { magnitudes, sampleRate } = input;
  const binHz = input.binHz ?? sampleRate / Math.max(2, magnitudes.length * 2);
  let total = 0;
  let weighted = 0;
  for (let i = 1; i < magnitudes.length; i++) {
    const m = magnitudes[i];
    if (!m) continue;
    total += m * m;
    weighted += m * m * i * binHz;
  }
  const centroidHz = total > 0 ? weighted / total : 0;
  const low = bandEnergy(magnitudes, binHz, 80, 1000);
  const high = bandEnergy(magnitudes, binHz, 4000, 9000);
  return {
    rms,
    zcr,
    centroidHz,
    f1Hz: peakIn(magnitudes, binHz, 200, 1000),
    f2Hz: peakIn(magnitudes, binHz, 900, 2600),
    sibilance: low + high > 0 ? high / (low + high) : 0,
  };
}

export interface ClassifyOptions {
  /** Below this RMS the mouth rests. */
  gate?: number;
}

/** One frame of audio -> the Arabic viseme that fits it best. */
export function classifyArabicViseme(
  features: VisemeFeatures,
  options: ClassifyOptions = {}
): ArabicVisemeId {
  const gate = options.gate ?? 0.012;
  if (!Number.isFinite(features.rms) || features.rms <= gate) return 'REST';

  // Unvoiced hiss: س ش ص, and the breathy ث ف ح خ at lower level.
  if (features.sibilance > 0.3 && features.centroidHz > 3200 && features.rms < 0.2) return 'FRICATIVE';
  if (features.zcr > 0.28 && features.rms < 0.12) return 'FRICATIVE';

  const { f1Hz, f2Hz } = features;
  // /i/: low F1, high F2. /u/: low F1, low F2. /a/: high F1.
  if (f1Hz < 450 && f2Hz > 1700) return 'II';
  if (f1Hz < 520 && f2Hz < 1100) return 'UU';
  if (f1Hz >= 600) return 'AA';
  if (f1Hz >= 520) return 'BACK';
  return 'AA';
}

/**
 * Closure detector: م and ب stop the air, so the mouth must shut for a beat
 * instead of easing down. Works from the envelope, not the spectrum.
 */
export function detectClosure(previousRms: number, rms: number, voicedFrames: number): boolean {
  if (voicedFrames < 2) return false;
  if (previousRms < 0.05) return false;
  return rms < previousRms * 0.35 && rms < 0.05;
}

export function blendMouthShapes(
  from: MouthShapeTarget,
  to: MouthShapeTarget,
  t: number
): MouthShapeTarget {
  const k = Math.max(0, Math.min(1, Number.isFinite(t) ? t : 0));
  return {
    open: from.open + (to.open - from.open) * k,
    form: from.form + (to.form - from.form) * k,
    funnel: from.funnel + (to.funnel - from.funnel) * k,
    pucker: from.pucker + (to.pucker - from.pucker) * k,
    x: from.x + (to.x - from.x) * k,
  };
}

export interface VoiceCalibration {
  /** RMS above which the mouth starts opening. */
  gate: number;
  /** Multiplier that maps the speaker's loud RMS to a fully open mouth. */
  gain: number;
  /** How fast the mouth opens per frame (0..1). */
  attack: number;
  /** How fast it closes per frame (0..1). */
  release: number;
  /** Median speaking RMS the calibration measured. */
  speakingRms: number;
  frames: number;
}

const DEFAULT_CALIBRATION: VoiceCalibration = {
  // Before the user calibrates: a normal speaking voice (RMS around 0.15)
  // should open the mouth fully, and room tone should not.
  gate: 0.012,
  gain: 6,
  attack: 0.45,
  release: 0.3,
  speakingRms: 0.15,
  frames: 0,
};

export function defaultCalibration(): VoiceCalibration {
  return { ...DEFAULT_CALIBRATION };
}

function percentile(sorted: number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.round((sorted.length - 1) * p)));
  return sorted[idx];
}

/**
 * Turn a few seconds of the speaker's own voice into mouth settings:
 * the noise floor becomes the gate, and the loud half of their speech becomes
 * a fully open mouth.
 */
export function calibrateFromSamples(samples: number[], previous?: VoiceCalibration): VoiceCalibration {
  const clean = samples.filter((v) => Number.isFinite(v) && v > 0).sort((a, b) => a - b);
  if (clean.length < 30) return previous ?? defaultCalibration();
  const floor = percentile(clean, 0.2);
  const speech = percentile(clean, 0.75);
  const peak = percentile(clean, 0.95);
  const gate = Math.min(0.08, Math.max(0.008, floor * 1.35 + 0.004));
  const span = Math.max(0.02, peak - gate);
  const gain = Math.min(12, Math.max(2, 1 / span));
  const noise = Math.max(0.001, floor);
  return {
    gate,
    gain,
    // Noisy rooms need more smoothing, quiet rooms can react faster.
    attack: speech / noise > 6 ? 0.5 : 0.38,
    release: 0.32,
    speakingRms: speech,
    frames: clean.length,
  };
}

/** Apply a calibrated curve: raw RMS -> mouth opening 0..1. */
export function shapeOpening(rms: number, calibration: VoiceCalibration): number {
  if (!Number.isFinite(rms) || rms <= calibration.gate) return 0;
  const open = (rms - calibration.gate) * calibration.gain;
  return open <= 0 ? 0 : open >= 1 ? 1 : open;
}
