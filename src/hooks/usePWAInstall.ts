import { useCallback, useEffect, useState } from 'react';
import { isNativePlatform } from '../platform/nativeBridge';
import {
  getInstallGuide,
  readBrowserEnvironment,
  type InstallGuide,
  type MobileEnvironment,
} from '../utils/mobileInstall';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

// Module-level cache so late-mounting components (e.g., Profile, Modals, Drawer)
// never miss a `beforeinstallprompt` event fired during initial page load.
let cachedDeferredPrompt: BeforeInstallPromptEvent | null = null;
const promptListeners = new Set<(event: BeforeInstallPromptEvent | null) => void>();

let globalListenerAttached = false;
function ensureGlobalPromptListener() {
  if (globalListenerAttached || typeof window === 'undefined') return;
  globalListenerAttached = true;

  window.addEventListener('beforeinstallprompt', (e: Event) => {
    e.preventDefault();
    cachedDeferredPrompt = e as BeforeInstallPromptEvent;
    promptListeners.forEach((listener) => listener(cachedDeferredPrompt));
  });

  window.addEventListener('appinstalled', () => {
    cachedDeferredPrompt = null;
    promptListeners.forEach((listener) => listener(null));
  });
}

export function usePWAInstall() {
  const isNative = isNativePlatform();
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(() =>
    isNative ? null : cachedDeferredPrompt
  );
  const [environment, setEnvironment] = useState<MobileEnvironment>(() =>
    readBrowserEnvironment(isNative)
  );
  const [isInstalled, setIsInstalled] = useState<boolean>(() =>
    isNative ? true : readBrowserEnvironment(false).isStandalone
  );

  useEffect(() => {
    if (isNative) {
      setIsInstalled(true);
      return;
    }

    ensureGlobalPromptListener();

    const syncEnv = () => {
      const next = readBrowserEnvironment(false);
      setEnvironment(next);
      setIsInstalled(next.isStandalone);
    };
    syncEnv();

    const onPromptChange = (nextPrompt: BeforeInstallPromptEvent | null) => {
      setDeferredPrompt(nextPrompt);
    };
    promptListeners.add(onPromptChange);

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    const standaloneQuery = window.matchMedia?.('(display-mode: standalone)');
    const handleDisplayModeChange = () => syncEnv();
    standaloneQuery?.addEventListener?.('change', handleDisplayModeChange);

    return () => {
      promptListeners.delete(onPromptChange);
      window.removeEventListener('appinstalled', handleAppInstalled);
      standaloneQuery?.removeEventListener?.('change', handleDisplayModeChange);
    };
  }, [isNative]);

  const install = useCallback(async (): Promise<'accepted' | 'dismissed' | 'unavailable'> => {
    const promptEvent = deferredPrompt ?? cachedDeferredPrompt;
    if (!promptEvent) return 'unavailable';
    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      if (outcome === 'accepted') {
        cachedDeferredPrompt = null;
        setDeferredPrompt(null);
        setIsInstalled(true);
        return 'accepted';
      }
      return 'dismissed';
    } catch {
      return 'unavailable';
    }
  }, [deferredPrompt]);

  const guide: InstallGuide = getInstallGuide(environment);

  return {
    isInstallable: !isNative && !!deferredPrompt,
    isInstalled,
    isNative,
    isIOS: !isNative && environment.platform === 'ios',
    isAndroid: !isNative && environment.platform === 'android',
    isInAppBrowser: !isNative && environment.isInAppBrowser,
    environment,
    guide,
    install,
  };
}
