/**
 * Live microphone level shaping for lip sync.
 *
 * Pure math only, so it can be unit-tested without Web Audio: the analyser in
 * `faceTracker.ts` feeds it raw RMS values and gets back a mouth-opening value.
 *
 * The mouth must never stick open after the talker stops, so the release path
 * is deliberately faster than the attack path and snaps to a hard zero.
 */

export const MIC_NOISE_GATE = 0.018;
export const MIC_OPEN_GAIN = 6.5;
export const MIC_ATTACK = 0.38;
export const MIC_RELEASE = 0.24;
export const MIC_ZERO_SNAP = 0.002;

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/** Raw RMS -> mouth opening, with a noise gate so room tone keeps the mouth shut. */
export function micOpenFromRms(
  rms: number,
  gain: number = MIC_OPEN_GAIN,
  gate: number = MIC_NOISE_GATE
): number {
  if (!Number.isFinite(rms) || rms <= 0) return 0;
  return clamp01((rms - gate) * gain);
}

/** One smoothing step: attack while opening, release while closing, snap to zero. */
export function smoothTowards(
  previous: number,
  target: number,
  attack: number = MIC_ATTACK,
  release: number = MIC_RELEASE
): number {
  const prev = clamp01(previous);
  const next = clamp01(target);
  const k = next > prev ? attack : release;
  const value = prev + (next - prev) * k;
  return value < MIC_ZERO_SNAP ? 0 : clamp01(value);
}

/** Level meter fill (0-100), with a mild curve so quiet speech still moves the bar. */
export function micMeterPercent(rms: number): number {
  if (!Number.isFinite(rms) || rms <= 0) return 0;
  return Math.round(Math.min(1, Math.pow(rms * 6, 0.6)) * 100);
}

/** Human label for an input device; browsers hide labels until mic permission is granted. */
export function micDeviceLabel(device: { deviceId: string; label?: string }, fallback: string): string {
  const label = (device.label || '').trim();
  if (label) return label;
  return device.deviceId === 'default' ? fallback : `${fallback} ${device.deviceId.slice(0, 4)}`;
}

/** Keeps the chosen device only if it is still plugged in. */
export function pickMicDeviceId(
  devices: Array<{ deviceId: string }>,
  preferred: string | null
): string | null {
  if (!preferred) return null;
  return devices.some((d) => d.deviceId === preferred) ? preferred : null;
}
