import test from 'node:test';
import assert from 'node:assert/strict';
import { isIosWebKit, shouldApplySafariBleed } from '../src/hooks/useSafariBleed.ts';

const ANDROID_CHROME =
  'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36';
const IPHONE_SAFARI =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.2 Mobile/15E148 Safari/604.1';
const IPAD_DESKTOP_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';
const MAC_SAFARI = IPAD_DESKTOP_UA;

test('isIosWebKit separates iOS from Android and desktop', () => {
  assert.equal(isIosWebKit(IPHONE_SAFARI, 'iPhone', 5), true);
  assert.equal(isIosWebKit(IPAD_DESKTOP_UA, 'MacIntel', 5), true, 'iPadOS 13+ desktop UA');
  assert.equal(isIosWebKit(ANDROID_CHROME, 'Linux armv8l', 5), false);
  assert.equal(isIosWebKit(MAC_SAFARI, 'MacIntel', 0), false, 'a real Mac has no touch points');
});

test('the bleed stays on for iOS Safari on a phone', () => {
  assert.equal(
    shouldApplySafariBleed({
      isMobileViewport: true,
      isObsMode: false,
      userAgent: IPHONE_SAFARI,
      platform: 'iPhone',
      maxTouchPoints: 5,
    }),
    true
  );
});

test('the bleed stays off for Android, desktop and OBS mode', () => {
  const android = {
    isMobileViewport: true,
    isObsMode: false,
    userAgent: ANDROID_CHROME,
    platform: 'Linux armv8l',
    maxTouchPoints: 5,
  };
  assert.equal(shouldApplySafariBleed(android), false, 'Android Chrome must not get the iOS band');
  assert.equal(shouldApplySafariBleed({ ...android, isMobileViewport: false }), false);
  assert.equal(
    shouldApplySafariBleed({
      isMobileViewport: true,
      isObsMode: true,
      userAgent: IPHONE_SAFARI,
      platform: 'iPhone',
      maxTouchPoints: 5,
    }),
    false,
    'OBS capture never gets the bleed'
  );
});
