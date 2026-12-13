import { useEffect, useState } from 'react';

/** Extra document paint above the visual viewport so iOS Safari can composite the status bar. */
export const SAFARI_BLEED_TOP = 120;
/** Extra document paint below so the compact tab bar can show the stage through Liquid Glass. */
export const SAFARI_BLEED_BOTTOM = 180;

export type SafariBleed = {
  active: boolean;
  padTop: number;
  padBottom: number;
  visualH: number;
  bandH: number;
};

const INACTIVE: SafariBleed = {
  active: false,
  padTop: 0,
  padBottom: 0,
  visualH: 0,
  bandH: 0,
};

function isStandaloneWebApp(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone)
  );
}

/**
 * iOS 26/27 Safari Liquid Glass only shows page pixels behind the status/tab bars
 * when the *document* is taller than the visual viewport and content is in normal
 * flow (not position:fixed). A 100dvh + overflow:hidden + fixed inset-0 shell
 * clips at the bar edge, so the bars fill with body background (the white strips).
 *
 * Recipe (Kelvin Man / on-device canvas studios): pad the document, scroll to the
 * pad, lock overflow, keep the stage in flow/absolute inside that band.
 */
export interface SafariBleedEnv {
  isMobileViewport: boolean;
  isObsMode: boolean;
  userAgent: string;
  platform: string;
  maxTouchPoints: number;
}

/** True on iOS WebKit, including iPadOS 13+, which reports a desktop Mac UA. */
export function isIosWebKit(userAgent: string, platform: string, maxTouchPoints: number): boolean {
  if (/Android/i.test(userAgent)) return false;
  if (/iPad|iPhone|iPod/i.test(userAgent)) return true;
  return /Mac/i.test(platform) && maxTouchPoints > 1;
}

/**
 * The bleed recipe only exists for iOS Safari's Liquid Glass bars. Enabling it on
 * every mobile viewport pads the document by 300 px on Android Chrome as well, so
 * the stage is sized against a box taller than the screen and the character sits
 * 120 px above the visible top. Only iOS gets the bleed.
 */
export function shouldApplySafariBleed(env: SafariBleedEnv): boolean {
  if (!env.isMobileViewport || env.isObsMode) return false;
  return isIosWebKit(env.userAgent, env.platform, env.maxTouchPoints);
}

export function useSafariBleed(enabled: boolean): SafariBleed {
  const [bleed, setBleed] = useState<SafariBleed>(INACTIVE);

  useEffect(() => {
    if (!enabled || isStandaloneWebApp()) {
      setBleed(INACTIVE);
      document.documentElement.classList.remove('safari-bleed');
      document.documentElement.style.removeProperty('--safari-bleed-band');
      return;
    }

    const pin = () => {
      const visualH = Math.round(window.visualViewport?.height ?? window.innerHeight);
      const padTop = SAFARI_BLEED_TOP;
      const padBottom = SAFARI_BLEED_BOTTOM;
      const bandH = visualH + padTop + padBottom;
      setBleed({ active: true, padTop, padBottom, visualH, bandH });
      document.documentElement.classList.add('safari-bleed');
      document.documentElement.style.setProperty('--safari-bleed-band', `${bandH}px`);
      window.scrollTo(0, padTop);
    };

    pin();
    const raf = window.requestAnimationFrame(() => {
      pin();
      // Glass bars cache the backdrop until a scroll/layout; nudge then restore.
      window.scrollTo(0, SAFARI_BLEED_TOP + 1);
      window.requestAnimationFrame(() => window.scrollTo(0, SAFARI_BLEED_TOP));
    });

    window.addEventListener('resize', pin);
    window.addEventListener('orientationchange', pin);
    window.visualViewport?.addEventListener('resize', pin);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', pin);
      window.removeEventListener('orientationchange', pin);
      window.visualViewport?.removeEventListener('resize', pin);
      document.documentElement.classList.remove('safari-bleed');
      document.documentElement.style.removeProperty('--safari-bleed-band');
    };
  }, [enabled]);

  return bleed;
}
