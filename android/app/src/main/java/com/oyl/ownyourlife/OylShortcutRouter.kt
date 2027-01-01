package com.oyl.ownyourlife

/**
 * Validates deep-link and Android launcher shortcut route targets so only
 * known OYL screens can be dispatched into the WebView router.
 */
object OylShortcutRouter {
    private val ALLOWED_SECTIONS = setOf(
        "dashboard",
        "habits",
        "planner",
        "goals",
        "missions",
        "learning",
        "fitness",
        "skills",
        "finance",
        "mental",
        "analytics",
        "profile",
        "guide"
    )

    fun sanitizeSection(raw: String?): String? {
        if (raw.isNullOrBlank()) return null
        val cleaned = raw.trim().lowercase().removePrefix("#")
        return if (cleaned in ALLOWED_SECTIONS) cleaned else null
    }
}
