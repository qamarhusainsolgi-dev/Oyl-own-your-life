package com.oyl.ownyourlife

import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import android.view.View
import android.webkit.WebSettings
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.core.view.WindowCompat
import com.getcapacitor.BridgeActivity

/**
 * Main Kotlin host activity for OYL — Own Your Life.
 *
 * Hosts the offline-first OYL engine inside a hardened Capacitor WebView,
 * manages native splash screen handoff, light system bar styling, and
 * validates Android launcher shortcut intents.
 */
class MainActivity : BridgeActivity() {

    private var pendingShortcutSection: String? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)

        configureSystemBars()
        configureWebView()
        captureShortcutSection(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        captureShortcutSection(intent)
        flushShortcutNavigation()
    }

    override fun onResume() {
        super.onResume()
        flushShortcutNavigation()
    }

    private fun configureSystemBars() {
        WindowCompat.getInsetsController(window, window.decorView).apply {
            isAppearanceLightStatusBars = true
            isAppearanceLightNavigationBars = true
        }
        window.statusBarColor = Color.parseColor(OYL_BACKGROUND_HEX)
        window.navigationBarColor = Color.parseColor(OYL_SURFACE_HEX)
    }

    private fun configureWebView() {
        val webView = bridge?.webView ?: return
        webView.setBackgroundColor(Color.parseColor(OYL_BACKGROUND_HEX))
        webView.overScrollMode = View.OVER_SCROLL_NEVER
        webView.isVerticalScrollBarEnabled = false
        webView.isHorizontalScrollBarEnabled = false

        webView.settings.apply {
            domStorageEnabled = true
            databaseEnabled = true
            mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
            allowFileAccess = false
            allowContentAccess = true
            mediaPlaybackRequiresUserGesture = true
            textZoom = 100
        }
    }

    private fun captureShortcutSection(intent: Intent?) {
        val rawSection = intent?.getStringExtra(EXTRA_OYL_SECTION)
            ?: intent?.data?.host
            ?: return

        val normalized = OylShortcutRouter.sanitizeSection(rawSection)
        if (normalized != null) {
            pendingShortcutSection = normalized
        }
    }

    private fun flushShortcutNavigation() {
        val section = pendingShortcutSection ?: return
        val webView = bridge?.webView ?: return
        pendingShortcutSection = null

        val script = "window.location.hash = '#$section';"
        webView.post {
            webView.evaluateJavascript(script, null)
        }
    }

    companion object {
        const val EXTRA_OYL_SECTION = "com.oyl.ownyourlife.EXTRA_SECTION"
        private const val OYL_BACKGROUND_HEX = "#FAFAFA"
        private const val OYL_SURFACE_HEX = "#FFFFFF"
    }
}
