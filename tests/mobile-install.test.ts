import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INSTALL_BANNER_COOLDOWN_MS,
  detectMobilePlatform,
  getInstallButtonLabel,
  getInstallGuide,
  shouldShowInstallBanner,
} from '../src/utils/mobileInstall';

test('detectMobilePlatform identifies iOS Safari and iPadOS 13+ desktop UA accurately', () => {
  const iphone = detectMobilePlatform({
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1',
    platform: 'iPhone',
    maxTouchPoints: 5,
  });
  assert.equal(iphone.platform, 'ios');
  assert.equal(iphone.browser, 'safari');
  assert.equal(iphone.isInAppBrowser, false);
  assert.equal(iphone.isStandalone, false);

  const ipadOS = detectMobilePlatform({
    userAgent:
      'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15',
    platform: 'MacIntel',
    maxTouchPoints: 5,
  });
  assert.equal(ipadOS.platform, 'ios');
  assert.equal(ipadOS.browser, 'safari');
  assert.equal(ipadOS.isTouchDevice, true);
});

test('detectMobilePlatform distinguishes Android browsers and embedded in-app WebViews', () => {
  const androidChrome = detectMobilePlatform({
    userAgent:
      'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36',
    platform: 'Linux armv8l',
    maxTouchPoints: 5,
  });
  assert.equal(androidChrome.platform, 'android');
  assert.equal(androidChrome.browser, 'chrome');
  assert.equal(androidChrome.isInAppBrowser, false);

  const samsung = detectMobilePlatform({
    userAgent:
      'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Mobile Safari/537.36',
    platform: 'Linux armv8l',
    maxTouchPoints: 5,
  });
  assert.equal(samsung.platform, 'android');
  assert.equal(samsung.browser, 'samsung');

  const instagram = detectMobilePlatform({
    userAgent:
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Instagram 320.0.0.0',
    platform: 'iPhone',
    maxTouchPoints: 5,
  });
  assert.equal(instagram.isInAppBrowser, true);
  assert.equal(instagram.browser, 'in_app');
  assert.match(getInstallGuide(instagram).heading, /Open in Safari/);

  const androidWebView = detectMobilePlatform({
    userAgent:
      'Mozilla/5.0 (Linux; Android 13; K; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0.0.0 Mobile Safari/537.36',
    platform: 'Linux armv8l',
    maxTouchPoints: 5,
  });
  assert.equal(androidWebView.isInAppBrowser, true);
  assert.match(getInstallGuide(androidWebView).heading, /Open in Chrome/);

  // Capacitor native app should NOT be flagged as an install-blocked in-app browser
  const nativeCap = detectMobilePlatform({
    userAgent:
      'Mozilla/5.0 (Linux; Android 13; K; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/124.0.0.0 Mobile Safari/537.36',
    isNative: true,
  });
  assert.equal(nativeCap.isStandalone, true);
  assert.equal(nativeCap.isInAppBrowser, false);
});

test('getInstallButtonLabel and getInstallGuide adapt to every platform', () => {
  const ios = detectMobilePlatform({
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) Safari/604.1',
    maxTouchPoints: 5,
  });
  assert.equal(getInstallButtonLabel(ios, false), 'Add to Home Screen');
  assert.equal(getInstallGuide(ios).steps.length, 3);

  const androidFirefox = detectMobilePlatform({
    userAgent: 'Mozilla/5.0 (Android 14; Mobile; rv:125.0) Gecko/125.0 Firefox/125.0',
    maxTouchPoints: 5,
  });
  assert.equal(getInstallButtonLabel(androidFirefox, false), 'Install on Android');
  assert.equal(getInstallButtonLabel(androidFirefox, true), 'Install App');
  assert.match(getInstallGuide(androidFirefox).heading, /Firefox/);

  const desktop = detectMobilePlatform({
    userAgent: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126.0.0.0 Safari/537.36',
    maxTouchPoints: 0,
  });
  assert.equal(desktop.platform, 'desktop');
  assert.equal(getInstallGuide(desktop).steps.length, 3);
});

test('shouldShowInstallBanner respects installed, native, and 7-day dismissal cooldown', () => {
  const now = Date.parse('2026-12-31T12:00:00.000Z');
  assert.equal(
    shouldShowInstallBanner({ isInstalled: true, isNative: false, dismissedAtIso: null, nowMs: now }),
    false
  );
  assert.equal(
    shouldShowInstallBanner({ isInstalled: false, isNative: true, dismissedAtIso: null, nowMs: now }),
    false
  );
  assert.equal(
    shouldShowInstallBanner({ isInstalled: false, isNative: false, dismissedAtIso: null, nowMs: now }),
    true
  );

  const twoDaysAgo = new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString();
  assert.equal(
    shouldShowInstallBanner({
      isInstalled: false,
      isNative: false,
      dismissedAtIso: twoDaysAgo,
      nowMs: now,
    }),
    false
  );

  const eightDaysAgo = new Date(now - INSTALL_BANNER_COOLDOWN_MS - 1000).toISOString();
  assert.equal(
    shouldShowInstallBanner({
      isInstalled: false,
      isNative: false,
      dismissedAtIso: eightDaysAgo,
      nowMs: now,
    }),
    true
  );
});
