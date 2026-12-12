/**
 * Stream mode: one URL that gives OBS (or any app that captures a browser)
 * a transparent, chrome-free stage at a fixed resolution.
 *
 *   ?stream=1&layout=vertical    -> 1080 x 1920
 *   ?stream=1&layout=horizontal  -> 1920 x 1080
 *   ?stream=1&layout=vertical&fps=30
 *
 * Pure so the URL contract is unit-tested instead of discovered by hand.
 */

export type StreamLayout = 'vertical' | 'horizontal';

export interface StreamModeConfig {
  enabled: boolean;
  layout: StreamLayout;
  width: number;
  height: number;
  /** 0 means "no cap". */
  fps: number;
}

export const STREAM_SIZES: Record<StreamLayout, { width: number; height: number }> = {
  vertical: { width: 1080, height: 1920 },
  horizontal: { width: 1920, height: 1080 },
};

const DEFAULT_LAYOUT: StreamLayout = 'horizontal';
const ALLOWED_FPS = [24, 30, 48, 60];

export function parseStreamMode(search: string): StreamModeConfig {
  const sp = new URLSearchParams(search);
  const enabled = sp.get('stream') === '1' || sp.get('stream') === 'true';
  const rawLayout = (sp.get('layout') || '').toLowerCase();
  const layout: StreamLayout =
    rawLayout === 'vertical' || rawLayout === 'portrait'
      ? 'vertical'
      : rawLayout === 'horizontal' || rawLayout === 'landscape'
        ? 'horizontal'
        : DEFAULT_LAYOUT;
  const rawFps = Number(sp.get('fps'));
  const fps = ALLOWED_FPS.includes(rawFps) ? rawFps : enabled ? 60 : 0;
  const size = STREAM_SIZES[layout];
  return { enabled, layout, width: size.width, height: size.height, fps };
}

/**
 * The two layouts the studio offers, each with its own dimensions.
 * The dialog renders straight from this, so a label can never drift from its
 * URL or from the size the stage really gets.
 */
export function streamLayouts(): Array<{
  layout: StreamLayout;
  width: number;
  height: number;
}> {
  return (['vertical', 'horizontal'] as StreamLayout[]).map((layout) => ({
    layout,
    width: STREAM_SIZES[layout].width,
    height: STREAM_SIZES[layout].height,
  }));
}

/** The two links the studio offers, ready to paste into OBS. */
export function buildStreamUrl(base: string, layout: StreamLayout, fps = 60): string {
  const url = new URL(base);
  url.searchParams.set('stream', '1');
  url.searchParams.set('layout', layout);
  url.searchParams.set('fps', String(fps));
  return url.toString();
}

/** Minimum milliseconds between rendered frames for a given cap. */
export function frameBudgetMs(fps: number): number {
  if (!Number.isFinite(fps) || fps <= 0) return 0;
  return 1000 / fps;
}
