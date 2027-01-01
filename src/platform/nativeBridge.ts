import { App as CapApp } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

export function isNativePlatform(): boolean {
  return Capacitor.isNativePlatform();
}

export function isNativeAndroid(): boolean {
  return Capacitor.getPlatform() === 'android';
}

export async function configureNativeChrome(theme: 'light' | 'dark' = 'light'): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setBackgroundColor({ color: theme === 'dark' ? '#0D0D10' : '#F4F3F8' });
    await StatusBar.setStyle({ style: theme === 'dark' ? Style.Dark : Style.Light });
  } catch {
    // Ignore on platforms/versions where StatusBar API is restricted
  }
}

export function triggerLightHaptic(durationMs = 12): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(durationMs);
    }
  } catch {
    // Ignore on browsers/WebViews that block vibration
  }
}

export async function hideNativeSplash(): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await SplashScreen.hide({ fadeOutDuration: 180 });
  } catch {
    // Ignore if splash screen already hidden
  }
}

export function registerAppPauseFlush(onPause: () => void): () => void {
  if (!isNativePlatform()) return () => {};
  let handle: { remove: () => Promise<void> } | null = null;
  let active = true;

  CapApp.addListener('appStateChange', ({ isActive }) => {
    if (!isActive) onPause();
  }).then((listener) => {
    if (!active) {
      void listener.remove();
    } else {
      handle = listener;
    }
  });

  return () => {
    active = false;
    if (handle) {
      void handle.remove();
    }
  };
}

export function registerAndroidBackButton(onBack: () => boolean): () => void {
  if (!isNativeAndroid()) return () => {};
  let handle: { remove: () => Promise<void> } | null = null;
  let active = true;

  CapApp.addListener('backButton', () => {
    const handled = onBack();
    if (!handled) {
      void CapApp.exitApp();
    }
  }).then((listener) => {
    if (!active) {
      void listener.remove();
    } else {
      handle = listener;
    }
  });

  return () => {
    active = false;
    if (handle) {
      void handle.remove();
    }
  };
}

/**
 * Safely opens external HTTPS URLs in the system browser/Custom Tab
 * rather than navigating the OYL WebView away from the local app origin.
 */
export async function openExternalUrl(url: string): Promise<void> {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error('Invalid URL.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Only secure HTTPS links are allowed.');
  }
  if (isNativePlatform()) {
    await Browser.open({ url: parsed.toString() });
  } else {
    window.open(parsed.toString(), '_blank', 'noopener,noreferrer');
  }
}
