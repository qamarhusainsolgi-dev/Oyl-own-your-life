import type { EvolveDatabaseSnapshot } from '../types/evolve';

export interface SnapshotSyncSummary {
  xp: number;
  habitsCount: number;
  goalsCount: number;
  tasksCount: number;
  updatedAt: string;
}

export function summarizeForSync(snapshot: EvolveDatabaseSnapshot): SnapshotSyncSummary {
  return {
    xp: Math.max(
      0,
      snapshot.xpEvents.reduce((sum, ev) => sum + ev.amount, 0)
    ),
    habitsCount: snapshot.habits.length,
    goalsCount: snapshot.goals.length,
    tasksCount: snapshot.dailyPlanTasks.length,
    updatedAt: snapshot.exportedAt,
  };
}

/**
 * Deterministic, synchronous hash suitable for change detection across local/cloud snapshots
 * (ignores volatile `exportedAt` timestamp so identical content produces identical hashes).
 */
export function computeSnapshotContentHash(snapshot: EvolveDatabaseSnapshot): string {
  const canonical = JSON.stringify({
    ...snapshot,
    exportedAt: '',
  });
  let h1 = 0xdeadbeef ^ canonical.length;
  let h2 = 0x41c6ce57 ^ canonical.length;
  for (let i = 0; i < canonical.length; i++) {
    const ch = canonical.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
}

export type SyncPlanAction = 'no_op' | 'push' | 'pull' | 'conflict';

export function decideSyncAction(params: {
  localHash: string;
  cloudHash: string | null;
  lastSyncedHash: string | null;
  localIsEmpty: boolean;
  cloudIsEmpty: boolean;
}): SyncPlanAction {
  const { localHash, cloudHash, lastSyncedHash, localIsEmpty, cloudIsEmpty } = params;

  if (!cloudHash || cloudIsEmpty) {
    return localIsEmpty ? 'no_op' : 'push';
  }

  if (localHash === cloudHash) return 'no_op';

  if (localIsEmpty && !cloudIsEmpty) return 'pull';

  // If only local changed since last sync -> safe push
  if (lastSyncedHash && cloudHash === lastSyncedHash && localHash !== lastSyncedHash) {
    return 'push';
  }

  // If only cloud changed since last sync -> safe pull
  if (lastSyncedHash && localHash === lastSyncedHash && cloudHash !== lastSyncedHash) {
    return 'pull';
  }

  // Both sides diverged (or first login with meaningful local & cloud data) -> require user choice!
  return 'conflict';
}

export function isSnapshotMeaningfullyEmpty(snapshot: EvolveDatabaseSnapshot): boolean {
  return (
    snapshot.habits.length === 0 &&
    snapshot.goals.length === 0 &&
    snapshot.missions.length === 0 &&
    snapshot.dailyPlanTasks.length === 0 &&
    snapshot.xpEvents.length === 0 &&
    snapshot.journalEntries.length === 0 &&
    snapshot.skills.length === 0 &&
    snapshot.workouts.length === 0
  );
}

function mergeById<T extends { id: string }>(local: T[], cloud: T[]): T[] {
  const map = new Map<string, T>();
  for (const item of cloud) {
    if (item && typeof item.id === 'string') map.set(item.id, item);
  }
  for (const item of local) {
    if (item && typeof item.id === 'string') map.set(item.id, item);
  }
  return Array.from(map.values());
}

function mergeHabitLogs<T extends { id: string; habitId: string; date: string; completedAt: string }>(
  local: T[],
  cloud: T[]
): T[] {
  const byKey = new Map<string, T>();
  const put = (item: T) => {
    const key = `${item.habitId}::${item.date}`;
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, item);
      return;
    }
    const existingMs = Date.parse(existing.completedAt) || 0;
    const itemMs = Date.parse(item.completedAt) || 0;
    if (itemMs >= existingMs) byKey.set(key, item);
  };
  for (const c of cloud) put(c);
  for (const l of local) put(l);
  return Array.from(byKey.values());
}

function mergeXpEvents(
  local: EvolveDatabaseSnapshot['xpEvents'],
  cloud: EvolveDatabaseSnapshot['xpEvents']
): EvolveDatabaseSnapshot['xpEvents'] {
  const seenIds = new Set<string>();
  const seenIdempotency = new Set<string>();
  const merged: EvolveDatabaseSnapshot['xpEvents'] = [];

  for (const ev of [...local, ...cloud]) {
    if (!ev || seenIds.has(ev.id)) continue;
    if (ev.idempotencyKey && seenIdempotency.has(ev.idempotencyKey)) continue;
    seenIds.add(ev.id);
    if (ev.idempotencyKey) seenIdempotency.add(ev.idempotencyKey);
    merged.push(ev);
  }

  merged.sort((a, b) => (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0));
  return merged;
}

/**
 * Non-destructive union merge: preserves user records from both devices and prevents duplicate XP awards.
 */
export function mergeSnapshotsSafely(
  local: EvolveDatabaseSnapshot,
  cloud: EvolveDatabaseSnapshot
): EvolveDatabaseSnapshot {
  const attrMap = new Map(cloud.attributes.map((a) => [a.key, a]));
  for (const localAttr of local.attributes) {
    const cloudAttr = attrMap.get(localAttr.key);
    if (!cloudAttr || localAttr.score >= cloudAttr.score) {
      attrMap.set(localAttr.key, localAttr);
    }
  }

  const localFreeze = local.streakFreeze;
  const cloudFreeze = cloud.streakFreeze;
  const mergedFreeze =
    localFreeze || cloudFreeze
      ? {
          available: Math.max(localFreeze?.available ?? 0, cloudFreeze?.available ?? 0),
          maxCapacity: Math.max(localFreeze?.maxCapacity ?? 3, cloudFreeze?.maxCapacity ?? 3),
          frozenDates: Array.from(
            new Set([...(cloudFreeze?.frozenDates ?? []), ...(localFreeze?.frozenDates ?? [])])
          ).sort(),
          earnedMilestoneIds: Array.from(
            new Set([
              ...(cloudFreeze?.earnedMilestoneIds ?? []),
              ...(localFreeze?.earnedMilestoneIds ?? []),
            ])
          ),
          armedForMissedDay: localFreeze?.armedForMissedDay ?? cloudFreeze?.armedForMissedDay ?? false,
          lastUpdatedAt: new Date().toISOString(),
        }
      : undefined;

  const subjectSet = new Set([
    ...(cloud.learningSubjects ?? []),
    ...(local.learningSubjects ?? []),
  ]);

  return {
    version: Math.max(local.version, cloud.version),
    exportedAt: new Date().toISOString(),
    preferences: {
      ...cloud.preferences,
      ...local.preferences,
      onboardingCompleted: Boolean(
        local.preferences.onboardingCompleted || cloud.preferences.onboardingCompleted
      ),
    },
    attributes: Array.from(attrMap.values()),
    attributeHistory: mergeById(local.attributeHistory, cloud.attributeHistory),
    xpEvents: mergeXpEvents(local.xpEvents, cloud.xpEvents),
    goals: mergeById(local.goals, cloud.goals),
    dailyPlanTasks: mergeById(local.dailyPlanTasks, cloud.dailyPlanTasks),
    weeklyReviews: mergeById(local.weeklyReviews, cloud.weeklyReviews),
    habits: mergeById(local.habits, cloud.habits),
    habitLogs: mergeHabitLogs(local.habitLogs, cloud.habitLogs),
    missions: mergeById(local.missions, cloud.missions),
    studySessions: mergeById(local.studySessions, cloud.studySessions),
    learningSubjects: Array.from(subjectSet),
    learningObjectives: mergeById(
      local.learningObjectives ?? [],
      cloud.learningObjectives ?? []
    ),
    readingItems: mergeById(local.readingItems, cloud.readingItems),
    knowledgeNotes: mergeById(local.knowledgeNotes, cloud.knowledgeNotes),
    workouts: mergeById(local.workouts, cloud.workouts),
    physicalLogs: mergeById(local.physicalLogs, cloud.physicalLogs),
    skills: mergeById(local.skills, cloud.skills),
    financeEntries: mergeById(local.financeEntries, cloud.financeEntries),
    savingsGoals: mergeById(local.savingsGoals, cloud.savingsGoals),
    businessIdeas: mergeById(local.businessIdeas, cloud.businessIdeas),
    journalEntries: mergeById(local.journalEntries, cloud.journalEntries),
    personalChallenges: mergeById(local.personalChallenges, cloud.personalChallenges),
    levelHistory: mergeById(local.levelHistory ?? [], cloud.levelHistory ?? []),
    achievementUnlocks: mergeById(
      local.achievementUnlocks ?? [],
      cloud.achievementUnlocks ?? []
    ),
    streakFreeze: mergedFreeze,
  };
}
