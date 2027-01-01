import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';
import { configureNativeChrome, isNativePlatform } from './platform/nativeBridge';

void configureNativeChrome();

// Only register the PWA service worker on web builds; inside Capacitor native
// Android, assets are bundled inside the APK and a service worker can serve stale bundles.
if (!isNativePlatform() && 'serviceWorker' in navigator) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      window.dispatchEvent(
        new CustomEvent('oyl:sw-update-ready', {
          detail: { applyUpdate: () => void updateSW(true) },
        })
      );
    },
    onOfflineReady() {
      window.dispatchEvent(new CustomEvent('oyl:sw-offline-ready'));
    },
    onRegisterError() {
      // Optional enhancement: app still runs normally without service worker
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);
