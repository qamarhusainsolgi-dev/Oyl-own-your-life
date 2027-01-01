# OYL Android App (Kotlin) & Install Guide

OYL is packaged as a real, private, offline-first **Kotlin Android app** (`com.oyl.ownyourlife`) powered by Capacitor 8 and AndroidX, and also supports **installable home-screen (PWA)** use on Android Chrome, desktop Chrome/Edge, and iPhone Safari.

No cloud account, backend server, or login is required. All data stays privately on your device inside local storage / IndexedDB.

---

## What Changed in the Kotlin Android Project

- **Kotlin Host (`android/app/src/main/java/com/oyl/ownyourlife/MainActivity.kt`)**:
  - Replaces the old Java stub with a full Kotlin `BridgeActivity`.
  - Integrates AndroidX `installSplashScreen()` for a smooth launch handoff.
  - Styles light status and navigation bars to match OYL (`#FAFAFA` / `#FFFFFF`).
  - Hardens WebView defaults (mixed content disabled, arbitrary file access disabled, DOM storage/IndexedDB enabled, consistent text zoom).
  - Handles **launcher app shortcuts** safely through `OylShortcutRouter.kt` after `WebViewListener.onPageLoaded` completes.
- **Kotlin Application (`OylApplication.kt`)**: Creates the local-only notification channel (`oyl_local_reminders`) on Android 8+.
- **Gradle & Kotlin Setup (`android/build.gradle`, `android/app/build.gradle`, `android/variables.gradle`)**:
  - Adds Kotlin Gradle Plugin `2.1.21` (matching Gradle `8.14.3`, AGP `8.13.0`, and Java `21`).
  - Adds `kotlin-stdlib` and `androidx.core:core-ktx`.
- **R8 / ProGuard Rules (`android/app/proguard-rules.pro`)**: Protects Capacitor bridge, plugins, JavaScript interfaces, SplashScreen, and `com.oyl.ownyourlife.**` from being stripped in minified release builds.
- **Branding & Icons**:
  - Updated adaptive foreground vector (`drawable-v24/ic_launcher_foreground.xml`), monochrome themed icon (`drawable/ic_launcher_monochrome.xml`), splash mark (`drawable/ic_splash_logo.xml`), dark background (`#0D0D10`), and legacy mipmap PNGs across `mdpi` through `xxxhdpi`.
- **Launcher Shortcuts (`res/xml/shortcuts.xml`)**: Long-press the OYL app icon on Android to jump straight into **Habits**, **Planner**, or **Goals**.
- **Unit Tests (`OylShortcutRouterTest.kt`)**: Verifies deep-link route allowlisting and rejects unsafe input.

---

## Option 1: Download & Install the APK via GitHub Actions (No Android Studio Needed)

1. Push this repository to GitHub (`main` branch).
2. Open the **Actions** tab on GitHub.
3. Select **Build OYL Android APK & AAB** (it runs automatically on push to `main`, or tap **Run workflow**).
4. Once green, download the artifact **`oyl-debug-apk-<run-number>`**.
5. Unzip it on your Android phone (or transfer `app-debug.apk` to your phone).
6. Tap `app-debug.apk`, allow **Install unknown apps** if Android asks, and tap **Install**.

---

## Option 2: Build Locally in Android Studio

Requirements: **Node.js 22+**, **JDK 21**, and **Android Studio** (with Android SDK 36).

```bash
npm ci
npm run build
npx cap sync android
```

Then open the `android/` folder in Android Studio, wait for Gradle sync, and click **Run** (or use **Build → Build Bundle(s) / APK(s) → Build APK(s)**).

From a terminal inside `android/`:

```bash
./gradlew testDebugUnitTest assembleDebug
```

The installable APK is generated at:
`android/app/build/outputs/apk/debug/app-debug.apk`

---

## Option 3: Signed Release APK / Play Store AAB

The GitHub Actions workflow automatically builds a **signed release APK and AAB** when you push a version tag like `v1.0.0` and configure these four repository secrets:

- `ANDROID_KEYSTORE_BASE64` — base64-encoded `.jks` keystore file
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

---

## Option 4: Install Directly from a Browser (No APK Required)

- **Android Chrome / Desktop Chrome / Edge**: Open the live OYL website, go to **Profile & Backup**, and tap **Install App** (or use the browser's **Install app / Add to Home screen** menu).
- **iPhone / iPad Safari**: Open OYL in Safari, go to **Profile & Backup**, tap **Install on iPhone** for quick steps (**Share → Add to Home Screen**).
