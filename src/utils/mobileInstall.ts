export type MobilePlatform = 'ios' | 'android' | 'desktop';

export type MobileBrowser =
  | 'safari'
  | 'chrome'
  | 'edge'
  | 'samsung'
  | 'firefox'
  | 'brave'
  | 'in_app'
  | 'other';

export interface MobileEnvironment {
  platform: MobilePlatform;
  browser: MobileBrowser;
  isStandalone: boolean;
  isInAppBrowser: boolean;
  isTouchDevice: boolean;
}

export interface InstallGuideStep {
  title: string;
  detail: string;
}

export interface InstallGuide {
  heading: string;
  subtitle: string;
  steps: InstallGuideStep[];
  tip?: string;
}

export interface DetectEnvironmentInput {
  userAgent: string;
  platform?: string;
  maxTouchPoints?: number;
  isStandaloneDisplay?: boolean;
  isNavigatorStandalone?: boolean;
  isNative?: boolean;
  isBrave?: boolean;
}

const INSTALL_BANNER_DISMISSED_KEY = 'oyl_install_banner_dismissed_at';
export const INSTALL_BANNER_COOLDOWN_MS = 7 * 24 * 60 * 60 * 1000;

/**
 * Pure detector for mobile OS, browser, standalone state, and embedded in-app WebViews
 * (Instagram, Facebook, WhatsApp, TikTok, etc.) where OS home-screen install is blocked.
 */
export function detectMobilePlatform(input: DetectEnvironmentInput): MobileEnvironment {
  const ua = (input.userAgent || '').toLowerCase();
  const navPlatform = (input.platform || '').toLowerCase();
  const maxTouchPoints = input.maxTouchPoints ?? 0;

  const isStandalone = Boolean(
    input.isNative || input.isStandaloneDisplay || input.isNavigatorStandalone
  );

  // Detect iOS including iPadOS 13+ which identifies as Macintosh with touch points
  const isIPhoneIPadIPod = /iphone|ipad|ipod/.test(ua);
  const isIPadOSDesktopUA = navPlatform === 'macintel' && maxTouchPoints > 1;
  const isIOS = isIPhoneIPadIPod || isIPadOSDesktopUA;
  const isAndroid = !isIOS && /android/.test(ua);

  const platform: MobilePlatform = isIOS ? 'ios' : isAndroid ? 'android' : 'desktop';

  const isInAppBrowser =
    /fban|fbav|instagram|line\/|micromessenger|snapchat|tiktok|bytedance|twitter|whatsapp|linkedinapp|gsa\//.test(
      ua
    ) ||
    (isAndroid && /; wv\)/.test(ua) && !input.isNative);

  let browser: MobileBrowser = 'other';
  if (isInAppBrowser) {
    browser = 'in_app';
  } else if (input.isBrave || /brave/.test(ua)) {
    browser = 'brave';
  } else if (/samsungbrowser/.test(ua)) {
    browser = 'samsung';
  } else if (/edga\/|edgios\/|edg\//.test(ua)) {
    browser = 'edge';
  } else if (/firefox|fxios/.test(ua)) {
    browser = 'firefox';
  } else if (/crios|chrome/.test(ua)) {
    browser = 'chrome';
  } else if (/safari/.test(ua)) {
    browser = 'safari';
  }

  return {
    platform,
    browser,
    isStandalone,
    isInAppBrowser,
    isTouchDevice: isIOS || isAndroid || maxTouchPoints > 1,
  };
}

export function getInstallButtonLabel(env: MobileEnvironment, hasNativePrompt: boolean): string {
  if (hasNativePrompt) return 'Install App';
  if (env.platform === 'ios') return 'Add to Home Screen';
  if (env.platform === 'android') return 'Install on Android';
  return 'Install App';
}

export function getInstallGuide(env: MobileEnvironment): InstallGuide {
  if (env.isInAppBrowser) {
    const targetBrowser = env.platform === 'ios' ? 'Safari' : 'Chrome';
    return {
      heading: `Open in ${targetBrowser} to Install`,
      subtitle:
        'You are viewing OYL inside an in-app browser, which blocks home-screen installation.',
      steps: [
        {
          title: 'Open the browser menu',
          detail: 'Tap the three dots (⋮ / •••) or Share icon in the corner of this screen.',
        },
        {
          title: `Choose "Open in ${targetBrowser}"`,
          detail: 'Or tap Copy App Link below and paste it directly into your browser.',
        },
        {
          title: 'Install OYL in one tap',
          detail: `Once opened in ${targetBrowser}, tap Install App to run OYL full screen offline.`,
        },
      ],
      tip: 'Your local habits, goals, and XP stay private on whichever browser you install from.',
    };
  }

  if (env.platform === 'ios') {
    if (env.browser !== 'safari') {
      return {
        heading: 'Install on iPhone / iPad',
        subtitle:
          'Apple gives the smoothest full-screen offline install from Safari (or Chrome Share menu on iOS 16.4+).',
        steps: [
          {
            title: 'Tap the Share button',
            detail: 'Look for the square with an upward arrow in your browser toolbar.',
          },
          {
            title: 'Scroll and tap "Add to Home Screen"',
            detail: 'If you do not see it, copy the link below and open it in Safari.',
          },
          {
            title: 'Tap "Add" to finish',
            detail: 'OYL launches like a real app with no browser bar and works offline.',
          },
        ],
      };
    }

    return {
      heading: 'Install on iPhone / iPad',
      subtitle: 'Add OYL to your Home Screen in under 10 seconds — no App Store required.',
      steps: [
        {
          title: 'Tap the Share button in Safari',
          detail: 'Tap the square-with-arrow icon at the bottom (iPhone) or top (iPad) of Safari.',
        },
        {
          title: 'Tap "Add to Home Screen"',
          detail: 'Scroll down the share sheet until you see Add to Home Screen.',
        },
        {
          title: 'Tap "Add"',
          detail: 'OYL appears on your Home Screen and opens full screen, completely offline.',
        },
      ],
      tip: 'TIP: Back up your data from Profile → Backup before clearing Safari website data.',
    };
  }

  if (env.platform === 'android') {
    if (env.browser === 'samsung') {
      return {
        heading: 'Install on Samsung / Android',
        subtitle: 'Install OYL directly from Samsung Internet for instant full-screen access.',
        steps: [
          {
            title: 'Tap the install icon or menu (≡)',
            detail: 'Tap the down-arrow icon in the address bar, or open the bottom-right menu.',
          },
          {
            title: 'Select "Add page to" → "Home screen"',
            detail: 'Confirm by tapping Add so OYL creates a dedicated app icon.',
          },
          {
            title: 'Launch offline anytime',
            detail: 'OYL opens without browser bars and keeps all progress locally on your phone.',
          },
        ],
      };
    }

    if (env.browser === 'firefox') {
      return {
        heading: 'Install on Android (Firefox)',
        subtitle: 'Add OYL to your Android home screen directly from Firefox.',
        steps: [
          {
            title: 'Tap the three-dot menu (⋮)',
            detail: 'Find it at the top-right or bottom-right corner of Firefox.',
          },
          {
            title: 'Tap "Install"',
            detail: 'Select Install (or Add to Home Screen) and confirm the prompt.',
          },
          {
            title: 'Enjoy full-screen offline access',
            detail: 'Open OYL right from your app drawer or home screen.',
          },
        ],
      };
    }

    return {
      heading: 'Install on Android',
      subtitle: 'Get OYL on your home screen and app drawer in seconds — fast, private, and offline.',
      steps: [
        {
          title: 'Tap the browser menu (⋮)',
          detail: 'Open the three-dot menu in Chrome, Edge, or Brave.',
        },
        {
          title: 'Tap "Install app" or "Add to Home screen"',
          detail: 'Android builds a lightweight app shortcut with its own icon and splash screen.',
        },
        {
          title: 'Confirm "Install"',
          detail: 'OYL launches full screen, caches for offline use, and stores data privately on device.',
        },
      ],
      tip: 'Prefer a standalone APK? This project also ships a complete Capacitor Android project ready to build.',
    };
  }

  return {
    heading: 'Install OYL on Mobile or Desktop',
    subtitle: 'Install in one click from your browser, or copy the link to install on any phone.',
    steps: [
      {
        title: 'Desktop (Chrome, Edge, Brave)',
        detail: 'Click the install icon on the right side of the address bar, then select Install.',
      },
      {
        title: 'Android Phone',
        detail: 'Open this link in Chrome, tap ⋮ → Install app / Add to Home screen.',
      },
      {
        title: 'iPhone / iPad',
        detail: 'Open this link in Safari, tap Share → Add to Home Screen → Add.',
      },
    ],
    tip: 'All data stays local to the device you install on. Use Profile → Backup to move data between devices.',
  };
}

export function shouldShowInstallBanner(input: {
  isInstalled: boolean;
  isNative: boolean;
  dismissedAtIso: string | null;
  nowMs?: number;
}): boolean {
  if (input.isInstalled || input.isNative) return false;
  if (!input.dismissedAtIso) return true;
  const dismissedMs = Date.parse(input.dismissedAtIso);
  if (!Number.isFinite(dismissedMs)) return true;
  const now = input.nowMs ?? Date.now();
  return now - dismissedMs >= INSTALL_BANNER_COOLDOWN_MS;
}

export function getInstallBannerDismissedAt(): string | null {
  try {
    return typeof window !== 'undefined'
      ? window.localStorage.getItem(INSTALL_BANNER_DISMISSED_KEY)
      : null;
  } catch {
    return null;
  }
}

export function dismissInstallBanner(): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(INSTALL_BANNER_DISMISSED_KEY, new Date().toISOString());
    }
  } catch {
    // Ignore storage quota or private mode failures
  }
}

export function readBrowserEnvironment(isNative = false): MobileEnvironment {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return {
      platform: 'desktop',
      browser: 'other',
      isStandalone: isNative,
      isInAppBrowser: false,
      isTouchDevice: false,
    };
  }

  const isStandaloneDisplay =
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    window.matchMedia?.('(display-mode: minimal-ui)').matches ||
    false;

  const isNavigatorStandalone =
    (navigator as unknown as { standalone?: boolean }).standalone === true;

  const isBrave = Boolean((navigator as unknown as { brave?: unknown }).brave);

  return detectMobilePlatform({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
    isStandaloneDisplay,
    isNavigatorStandalone,
    isNative,
    isBrave,
  });
}
