# OYL Update 01 — Data Safety & MVP Reliability Verification

Date: 2026-12-28

> Note on repository docs: Upstream planning documents (`docs/NEXT-UPDATE.md`, `docs/AUDIT-2026-12-27.md`, `docs/MVP.md`, `docs/PRD.md`, `docs/ROADMAP.md`, `docs/PRODUCT-STRATEGY.md`) are not present in this workspace, and this workspace has no git remote. All fixes below were audited directly against the live source code (`src/db/indexedDb.ts`, `src/context/EvolveContext.tsx`, `src/App.tsx`, `src/views/ProfileView.tsx`, `src/engine/xpEngine.ts`).

## Fixed and Verified

1. **IndexedDB Open & Read Safety (`src/db/indexedDb.ts`)**
   - Added `request.onblocked`, `db.onversionchange` auto-close, and guaranteed `db.close()` in `finally`.
   - `loadSnapshotFromIndexedDB()` now distinguishes a genuinely missing key (`req.result === undefined` → `status: 'empty'`) from corrupted falsy values (`null`/`0`/`""` → `status: 'error'`), attaches `tx.onerror`/`tx.onabort`/`req.onerror`, and returns no fallback empty snapshot on error.
   - `performLoad()` in `EvolveContext.tsx` blocks auto-writes (`autoWriteBlockedRef`), keeps `hasLoadedRef.current = false`, and preserves any existing in-memory state when a read fails.

2. **IndexedDB Write Durability, Serialization & Safe Recovery (`src/db/indexedDb.ts`, `src/context/EvolveContext.tsx`, `src/App.tsx`)**
   - `putSnapshotCommitted()` resolves strictly on `tx.oncomplete` (never `req.onsuccess`) and syncs `localStorage` preferences only after transaction commit succeeds.
   - Added `SnapshotWriteQueue` to serialize writes in strict FIFO order and coalesce intermediate rapid snapshots so older writes cannot overwrite newer ones.
   - `resetIndexedDB()` commits the fresh snapshot inside IndexedDB before clearing/replacing `localStorage` preferences.
   - Fixed the storage error banner in `src/App.tsx` so `write_error` shows **Retry Save** (`retrySaveToStorage`) instead of **Retry Load** (which previously reloaded and discarded unsaved in-memory edits). `ProfileView.tsx` also exposes **Retry Save** on write failure.
   - Removed eager `savePreferences()` inside `updatePreferences()` React updater.

3. **Comprehensive Backup Validation, Preview & Atomic Restore (`src/db/indexedDb.ts`, `src/views/ProfileView.tsx`)**
   - Enforced 10 MB UTF-8 byte-size limit (`MAX_BACKUP_BYTES`), JSON syntax check, supported schema version (`1`), `exportedAt`/timestamp validity, calendar date (`YYYY-MM-DD`) validity, required array/object shapes, numeric range checks, unique record IDs across all collections and nested milestones, unique `xpEvents.idempotencyKey`, and cross-record references (`habitLogs.habitId`, `dailyPlanTasks.goalId`, `xpEvents.correctionOfEventId`, `levelHistory.triggerEventId`).
   - Added `deleteHabit` cleanup of matching `habitLogs` and `deleteGoal` unlinking of `dailyPlanTasks.goalId` to keep exported snapshots referentially clean.
   - Added `parseAndValidateBackup()`, `summarizeSnapshot()`, and `restoreSnapshotAtomically()`.
   - Added a **Restore Preview Modal** in `ProfileView.tsx` showing current vs. incoming record counts and requiring explicit user confirmation before committing restore in one atomic `readwrite` transaction.

4. **Deterministic XP Award Semantics (`src/context/EvolveContext.tsx`)**
   - Updated `mutate()` and `applyAndNotify()` to execute once synchronously against `dataRef.current`, immediately assign `dataRef.current = res.next`, and call `setData(res.next)`.
   - Eliminates double-execution UID drift and guarantees `awardXp()` and `recordXpCorrection()` return deterministic booleans even on back-to-back calls in the same render tick.

## Verification Executed

- `npm run build` (`compile_applet`): **Passed**
- `npm run lint` (`tsc --noEmit`): **Passed (0 errors)**
- `npx tsx --test tests/oyl-core.test.ts tests/xp-engine.test.ts tests/personal-dev.test.ts tests/data-safety.test.ts`: **25/25 passed, 0 failed**
- `npx cap sync android`: **Passed** (executed sequentially after build)

## Remaining Risks & Environment Limitations

- Upstream `docs/NEXT-UPDATE.md` / `docs/AUDIT-2026-12-27.md` were unavailable inside this workspace, so exit-criteria matching relied on the prompt specification and live source audit.
- Existing older exported backups containing manually deleted-habit `habitLogs` or deleted-goal `dailyPlanTasks.goalId` references will now be rejected by strict cross-reference validation (safe fail-closed behavior).
- Real browser multi-tab IndexedDB `blocked` / quota eviction behavior was verified using deterministic in-memory `IDBDatabase` test mocks; manual verification in Chrome/Android WebView is still recommended before shipping.
- This workspace is not connected to a git remote (`main` cannot be pulled/pushed here) and has no local Java JDK / Android SDK.
