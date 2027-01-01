package com.oyl.ownyourlife

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class OylShortcutRouterTest {

    @Test
    fun acceptsKnownSections() {
        assertEquals("habits", OylShortcutRouter.sanitizeSection("habits"))
        assertEquals("planner", OylShortcutRouter.sanitizeSection(" #PLANNER "))
        assertEquals("goals", OylShortcutRouter.sanitizeSection("Goals"))
    }

    @Test
    fun rejectsUnknownOrUnsafeInput() {
        assertNull(OylShortcutRouter.sanitizeSection(null))
        assertNull(OylShortcutRouter.sanitizeSection(""))
        assertNull(OylShortcutRouter.sanitizeSection("javascript:alert(1)"))
        assertNull(OylShortcutRouter.sanitizeSection("habits';alert(1);//"))
        assertNull(OylShortcutRouter.sanitizeSection("unknown_screen"))
    }
}
