import assert from 'node:assert/strict';
import test from 'node:test';
import {
  createEmptySnapshot,
  loadSnapshotFromIndexedDB,
  MAX_BACKUP_BYTES,
  parseAndValidateBackup,
  resetIndexedDB,
  restoreSnapshotAtomically,
  saveSnapshotToIndexedDB,
  SnapshotWriteQueue,
  validateAndNormalizeSnapshot,
} from '../src/db/indexedDb';
import { applyXpEvent, createAuditableXpCorrection } from '../src/engine/xpEngine';
import type { EvolveDatabaseSnapshot } from '../src/types/evolve';

interface FakeIdbConfig {
  mode:
    | 'ok'
    | 'open_error'
    | 'open_blocked'
    | 'read_error'
    | 'read_abort'
    | 'write_abort_after_req_success';
  storedValue?: unknown;
  hasStoredKey?: boolean;
}

function createFakeLocalStorage() {
  const map = new Map<string, string>();
  return {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => {
      map.set(k, String(v));
    },
    removeItem: (k: string) => {
      map.delete(k);
    },
    clear: () => map.clear(),
  };
}

function installFakeIndexedDb(config: FakeIdbConfig) {
  let writeCount = 0;
  let stored: unknown = config.storedValue;
  let hasKey = config.hasStoredKey ?? config.storedValue !== undefined;

  const fakeIdb = {
    open() {
      const req: Record<string, unknown> = {
        result: null,
        error: null,
        onupgradeneeded: null,
        onsuccess: null,
        onerror: null,
        onblocked: null,
      };

      queueMicrotask(() => {
        if (config.mode === 'open_error') {
          req.error = new Error('Simulated IDB open failure');
          (req.onerror as (() => void) | null)?.();
          return;
        }
        if (config.mode === 'open_blocked') {
          (req.onblocked as (() => void) | null)?.();
          return;
        }

        const db = {
          objectStoreNames: { contains: () => true },
          createObjectStore: () => ({}),
          onversionchange: null as (() => void) | null,
          close: () => undefined,
          transaction: (_storeName: string, mode: 'readonly' | 'readwrite') => {
            const tx: Record<string, unknown> = {
              error: null,
              oncomplete: null,
              onerror: null,
              onabort: null,
              objectStore: () => ({
                get: () => {
                  const getReq: Record<string, unknown> = {
                    result: undefined,
                    error: null,
                    onsuccess: null,
                    onerror: null,
                  };
                  queueMicrotask(() => {
                    if (config.mode === 'read_error') {
                      getReq.error = new Error('Simulated read failure');
                      (getReq.onerror as (() => void) | null)?.();
                      tx.error = getReq.error;
                      (tx.onerror as (() => void) | null)?.();
                      return;
                    }
                    if (config.mode === 'read_abort') {
                      tx.error = new Error('Simulated read abort');
                      (tx.onabort as (() => void) | null)?.();
                      return;
                    }
                    getReq.result = hasKey ? structuredClone(stored) : undefined;
                    (getReq.onsuccess as (() => void) | null)?.();
                    (tx.oncomplete as (() => void) | null)?.();
                  });
                  return getReq;
                },
                put: (value: unknown) => {
                  writeCount += 1;
                  const putReq: Record<string, unknown> = {
                    error: null,
                    onsuccess: null,
                    onerror: null,
                  };
                  queueMicrotask(() => {
                    if (mode === 'readwrite' && config.mode === 'write_abort_after_req_success') {
                      // Fire req.onsuccess first to verify caller waits for tx.oncomplete!
                      (putReq.onsuccess as (() => void) | null)?.();
                      tx.error = new Error('QuotaExceededError: simulated commit abort');
                      (tx.onabort as (() => void) | null)?.();
                      return;
                    }
                    stored = structuredClone(value);
                    hasKey = true;
                    (putReq.onsuccess as (() => void) | null)?.();
                    (tx.oncomplete as (() => void) | null)?.();
                  });
                  return putReq;
                },
              }),
            };
            return tx;
          },
        };

        req.result = db;
        (req.onsuccess as (() => void) | null)?.();
      });

      return req;
    },
  };

  Object.defineProperty(globalThis, 'indexedDB', {
    value: fakeIdb,
    configurable: true,
    writable: true,
  });

  return {
    getWriteCount: () => writeCount,
    getStored: () => stored,
    setMode: (nextMode: FakeIdbConfig['mode']) => {
      config.mode = nextMode;
    },
    seed: (value: unknown) => {
      stored = value;
      hasKey = true;
    },
  };
}

function buildValidPopulatedSnapshot(): EvolveDatabaseSnapshot {
  const now = '2026-12-28T12:00:00.000Z';
  const base = createEmptySnapshot({ displayName: 'Tester', motto: 'Steady progress.' });
  return {
    ...base,
    exportedAt: now,
    goals: [
      {
        id: 'goal_1',
        title: 'Ship Update 01',
        description: 'Data safety hardening',
        timeframe: 'weekly',
        category: 'Productivity',
        targetDate: '2026-12-31',
        progress: 60,
        milestones: [{ id: 'ms_1', title: 'Write tests', completed: true }],
        completed: false,
        archived: false,
        status: 'active',
        createdAt: now,
      },
    ],
    dailyPlanTasks: [
      {
        id: 'task_1',
        date: '2026-12-28',
        title: 'Verify IndexedDB transaction commit',
        timeBlock: 'Morning',
        priority: 'high',
        deadline: '2026-12-29',
        completed: true,
        goalId: 'goal_1',
        createdAt: now,
      },
    ],
    habits: [
      {
        id: 'habit_1',
        title: 'Morning Walk',
        category: 'Fitness',
        attributeKey: 'physical_fitness',
        xpReward: 25,
        targetDaysPerWeek: 7,
        archived: false,
        createdAt: now,
      },
    ],
    habitLogs: [
      {
        id: 'hlog_1',
        habitId: 'habit_1',
        date: '2026-12-28',
        completed: true,
        completedAt: now,
      },
    ],
    xpEvents: [
      {
        id: 'xp_1',
        sourceId: 'hlog_1',
        idempotencyKey: 'habit:habit_1:2026-12-28',
        sourceType: 'habit',
        amount: 25,
        reason: 'Habit: Morning Walk',
        attributeKey: 'physical_fitness',
        localDate: '2026-12-28',
        timestamp: now,
      },
    ],
  };
}

test('IndexedDB loading distinguishes empty first-install, existing data, read errors, blocked open, and corrupted falsy values', async () => {
  const ls = createFakeLocalStorage();
  Object.defineProperty(globalThis, 'localStorage', { value: ls, configurable: true, writable: true });

  // 1. Fresh install
  const env = installFakeIndexedDb({ mode: 'ok', hasStoredKey: false });
  const freshRes = await loadSnapshotFromIndexedDB();
  assert.equal(freshRes.status, 'empty');
  assert.equal(env.getWriteCount(), 0);

  // 2. Existing user data
  const populated = buildValidPopulatedSnapshot();
  env.seed(populated);
  const okRes = await loadSnapshotFromIndexedDB();
  assert.equal(okRes.status, 'ok');
  if (okRes.status === 'ok') {
    assert.equal(okRes.snapshot.goals.length, 1);
    assert.equal(okRes.snapshot.xpEvents[0].amount, 25);
  }

  // 3. Open failure never returns an empty fallback snapshot or writes to DB
  env.setMode('open_error');
  const openErr = await loadSnapshotFromIndexedDB();
  assert.equal(openErr.status, 'error');
  assert.equal('snapshot' in openErr, false);
  assert.equal(env.getWriteCount(), 0);

  // 4. Blocked open returns explicit error
  env.setMode('open_blocked');
  const blockedErr = await loadSnapshotFromIndexedDB();
  assert.equal(blockedErr.status, 'error');
  assert.match(blockedErr.error, /blocked/i);

  // 5. Read error & transaction abort return explicit errors without writing
  env.setMode('read_error');
  const readErr = await loadSnapshotFromIndexedDB();
  assert.equal(readErr.status, 'error');
  assert.equal(env.getWriteCount(), 0);

  env.setMode('read_abort');
  const abortErr = await loadSnapshotFromIndexedDB();
  assert.equal(abortErr.status, 'error');
  assert.equal(env.getWriteCount(), 0);

  // 6. Corrupted falsy stored value (null) is treated as error, NEVER fresh install
  env.setMode('ok');
  env.seed(null);
  const corruptNull = await loadSnapshotFromIndexedDB();
  assert.equal(corruptNull.status, 'error');

  // 7. Retry after temporary failure succeeds when storage recovers
  env.seed(populated);
  const recovered = await loadSnapshotFromIndexedDB();
  assert.equal(recovered.status, 'ok');
});

test('IndexedDB persistence waits for tx.oncomplete, preserves preferences on abort, and retries cleanly', async () => {
  const ls = createFakeLocalStorage();
  Object.defineProperty(globalThis, 'localStorage', { value: ls, configurable: true, writable: true });

  const initial = buildValidPopulatedSnapshot();
  ls.setItem('evolve_preferences_v1', JSON.stringify(initial.preferences));
  const env = installFakeIndexedDb({ mode: 'ok', storedValue: initial, hasStoredKey: true });

  // Simulate req.onsuccess followed by tx.onabort
  env.setMode('write_abort_after_req_success');
  const modified = {
    ...initial,
    preferences: { ...initial.preferences, displayName: 'ShouldNotPersistInPrefs' },
  };
  await assert.rejects(() => saveSnapshotToIndexedDB(modified), /abort|QuotaExceededError/i);

  // Stored DB value and localStorage prefs must both remain intact
  assert.equal((env.getStored() as EvolveDatabaseSnapshot).preferences.displayName, 'Tester');
  assert.equal(JSON.parse(ls.getItem('evolve_preferences_v1')!).displayName, 'Tester');

  // Retry after write failure succeeds
  env.setMode('ok');
  await saveSnapshotToIndexedDB(modified);
  assert.equal(
    (env.getStored() as EvolveDatabaseSnapshot).preferences.displayName,
    'ShouldNotPersistInPrefs'
  );
  assert.equal(
    JSON.parse(ls.getItem('evolve_preferences_v1')!).displayName,
    'ShouldNotPersistInPrefs'
  );

  // Reset failure also leaves preferences untouched
  env.setMode('write_abort_after_req_success');
  await assert.rejects(() => resetIndexedDB(), /abort|QuotaExceededError/i);
  assert.equal(
    JSON.parse(ls.getItem('evolve_preferences_v1')!).displayName,
    'ShouldNotPersistInPrefs'
  );
});

test('SnapshotWriteQueue serializes rapid updates so the latest snapshot always wins', async () => {
  const writtenNames: string[] = [];
  let releaseFirst: (() => void) | null = null;
  let callIndex = 0;

  const queue = new SnapshotWriteQueue(async (snap) => {
    callIndex += 1;
    if (callIndex === 1) {
      await new Promise<void>((resolve) => {
        releaseFirst = resolve;
      });
    }
    writtenNames.push(snap.preferences.displayName);
  });

  const base = createEmptySnapshot();
  const p1 = queue.enqueue({ ...base, preferences: { ...base.preferences, displayName: 'v1' } });
  const p2 = queue.enqueue({ ...base, preferences: { ...base.preferences, displayName: 'v2' } });
  const p3 = queue.enqueue({ ...base, preferences: { ...base.preferences, displayName: 'v3' } });

  releaseFirst!();
  await Promise.all([p1, p2, p3]);

  // v1 started first, then v2 & v3 coalesced so v3 is always the final persisted snapshot
  assert.deepEqual(writtenNames, ['v1', 'v3']);
});

test('parseAndValidateBackup enforces schema, ranges, dates, uniqueness, cross-references, and size limits', () => {
  const valid = buildValidPopulatedSnapshot();
  const preview = parseAndValidateBackup(JSON.stringify(valid));
  assert.equal(preview.summary.totalXp, 25);
  assert.equal(preview.summary.goalsCount, 1);
  assert.equal(preview.summary.habitsCount, 1);

  // Malformed JSON
  assert.throws(() => parseAndValidateBackup('{not json'), /not valid JSON/i);

  // Oversized backup
  const oversized = ' '.repeat(MAX_BACKUP_BYTES + 10);
  assert.throws(() => parseAndValidateBackup(oversized), /10 MB/i);

  // Unsupported version
  assert.throws(
    () => validateAndNormalizeSnapshot({ ...valid, version: 2 }),
    /Unsupported backup version/i
  );

  // Duplicate attribute key
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        attributes: [
          { key: 'discipline', score: 10, updatedAt: '' },
          { key: 'discipline', score: 20, updatedAt: '' },
        ],
      }),
    /duplicate attribute key/i
  );

  // Duplicate goal ID
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        goals: [valid.goals[0], { ...valid.goals[0] }],
      }),
    /duplicate ID/i
  );

  // Duplicate XP idempotency key
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        xpEvents: [
          valid.xpEvents[0],
          { ...valid.xpEvents[0], id: 'xp_2', sourceId: 'other_src' },
        ],
      }),
    /duplicate XP event idempotency key/i
  );

  // Broken cross-record references
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        habitLogs: [{ ...valid.habitLogs[0], habitId: 'missing_habit' }],
      }),
    /references missing habit/i
  );

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        dailyPlanTasks: [{ ...valid.dailyPlanTasks[0], goalId: 'missing_goal' }],
      }),
    /references missing goal/i
  );

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        xpEvents: [
          valid.xpEvents[0],
          {
            id: 'xp_corr',
            sourceId: 'corr_1',
            sourceType: 'correction',
            amount: -5,
            reason: 'Fix typo',
            correctionOfEventId: 'nonexistent_event',
            timestamp: '2026-12-28T12:00:00.000Z',
          },
        ],
      }),
    /references missing event/i
  );

  // Out-of-range numeric values & invalid calendar date
  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        goals: [{ ...valid.goals[0], progress: 150 }],
      }),
    /0–100/
  );

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        dailyPlanTasks: [{ ...valid.dailyPlanTasks[0], date: '2026-02-30' }],
      }),
    /invalid date/i
  );

  assert.throws(
    () =>
      validateAndNormalizeSnapshot({
        ...valid,
        preferences: 'invalid-prefs',
      }),
    /preferences/i
  );
});

test('atomic restore preserves existing data on failure and commits cleanly on success', async () => {
  const ls = createFakeLocalStorage();
  Object.defineProperty(globalThis, 'localStorage', { value: ls, configurable: true, writable: true });

  const original = buildValidPopulatedSnapshot();
  ls.setItem('evolve_preferences_v1', JSON.stringify(original.preferences));
  const env = installFakeIndexedDb({ mode: 'ok', storedValue: original, hasStoredKey: true });

  const replacement: EvolveDatabaseSnapshot = {
    ...buildValidPopulatedSnapshot(),
    preferences: { ...original.preferences, displayName: 'RestoredUser' },
  };

  // Failed atomic restore keeps existing DB and prefs intact
  env.setMode('write_abort_after_req_success');
  await assert.rejects(() => restoreSnapshotAtomically(replacement), /abort|QuotaExceededError/i);
  assert.equal((env.getStored() as EvolveDatabaseSnapshot).preferences.displayName, 'Tester');
  assert.equal(JSON.parse(ls.getItem('evolve_preferences_v1')!).displayName, 'Tester');

  // Successful atomic restore replaces snapshot and syncs prefs after commit
  env.setMode('ok');
  const committed = await restoreSnapshotAtomically(replacement);
  assert.equal(committed.preferences.displayName, 'RestoredUser');
  assert.equal((env.getStored() as EvolveDatabaseSnapshot).preferences.displayName, 'RestoredUser');
  assert.equal(JSON.parse(ls.getItem('evolve_preferences_v1')!).displayName, 'RestoredUser');
});

test('synchronous ref-backed XP awards return deterministic results across concurrent duplicate attempts', () => {
  const stateRef = { current: createEmptySnapshot() };
  const awardSync = (sourceId: string, key: string, amount: number): boolean => {
    const res = applyXpEvent(stateRef.current, {
      sourceId,
      idempotencyKey: key,
      sourceType: 'mission',
      amount,
      reason: 'Quest completed',
      attributeKey: 'productivity',
      attributeDelta: 10,
    });
    stateRef.current = res.next;
    return res.awarded;
  };

  // Back-to-back calls simulating rapid double click / same render tick
  const first = awardSync('mission_1', 'mission:1', 50);
  const second = awardSync('mission_1', 'mission:1', 50);
  const third = awardSync('mission_other', 'mission:1', 50);

  assert.equal(first, true);
  assert.equal(second, false);
  assert.equal(third, false);
  assert.equal(stateRef.current.xpEvents.length, 1);

  const totalXp = stateRef.current.xpEvents.reduce((sum, e) => sum + e.amount, 0);
  assert.equal(totalXp, 50);

  // Correction against a missing XP event fails deterministically without altering history
  const missingCorr = createAuditableXpCorrection(stateRef.current, {
    originalEventId: 'does_not_exist',
    deltaAmount: -10,
    reason: 'Invalid adjustment',
  });
  assert.equal(missingCorr.awarded, false);
  assert.equal(missingCorr.next.xpEvents.length, 1);
});

test('backup validation accepts safe image avatar data URLs and rejects unsafe or oversized ones', () => {
  const base = buildValidPopulatedSnapshot();
  const validJpeg = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/';
  const validPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB';
  const validWebp = 'data:image/webp;base64,UklGRh4AAABXRUJQVlA4TBEAAAAv';

  for (const dataUrl of [validJpeg, validPng, validWebp]) {
    const parsed = parseAndValidateBackup(
      JSON.stringify({
        ...base,
        preferences: { ...base.preferences, avatarDataUrl: dataUrl, avatarPreset: 'crimson' },
      })
    );
    assert.equal(parsed.snapshot.preferences.avatarDataUrl, dataUrl);
    assert.equal(parsed.snapshot.preferences.avatarPreset, 'crimson');
  }

  for (const unsafeUrl of [
    'data:image/svg+xml;base64,PHN2Zy8+',
    'https://example.com/avatar.png',
    'javascript:alert(1)',
    `data:image/jpeg;base64,${'A'.repeat(300_050)}`,
  ]) {
    assert.throws(() =>
      parseAndValidateBackup(
        JSON.stringify({
          ...base,
          preferences: { ...base.preferences, avatarDataUrl: unsafeUrl },
        })
      )
    );
  }
});
