import assert from 'node:assert/strict';
import test from 'node:test';
import { createEmptySnapshot } from '../src/db/indexedDb';
import {
  DEFAULT_ELIGIBILITY_RULES,
  DEFAULT_FEATURE_FLAGS,
  evaluateEligibility,
  extractEligibilityStats,
  hasRoleAccess,
  isAdminRole,
  isFeatureAvailable,
  isStaffRole,
  sanitizeSafeUrl,
} from '../src/engine/eligibilityEngine';
import {
  computeSnapshotContentHash,
  decideSyncAction,
  mergeSnapshotsSafely,
} from '../src/engine/cloudSyncEngine';
import { computeWeeklyReviewSummary } from '../src/engine/engagementEngine';

test('eligibilityEngine evaluates Tier 0 locked state with remaining checks', () => {
  const snap = createEmptySnapshot({ onboardingCompleted: false });
  const stats = extractEligibilityStats(snap, {
    accountCreatedAt: new Date().toISOString(),
    emailVerified: false,
  });
  const res = evaluateEligibility(stats, DEFAULT_ELIGIBILITY_RULES, 0);
  assert.equal(res.computedTier, 0);
  assert.equal(res.effectiveTier, 0);
  assert.equal(res.nextTier, 1);
  assert.equal(res.nextTierLabel, 'Initiate');
  assert.ok(res.remainingLabels.length >= 3);
  assert.ok(res.progressPercent < 100);
});

test('eligibilityEngine unlocks Tiers 1-3 and honors grandfathering policy', () => {
  const baseStats = {
    accountAgeDays: 10,
    level: 6,
    xp: 1200,
    habitsCompleted: 25,
    goalsCompleted: 3,
    activityDays: 10,
    onboardingCompleted: true,
    emailVerified: true,
  };
  const tier3 = evaluateEligibility(baseStats, DEFAULT_ELIGIBILITY_RULES, 0);
  assert.equal(tier3.computedTier, 3);
  assert.equal(tier3.effectiveTier, 3);
  assert.equal(tier3.nextTier, null);

  // Raise Tier 3 requirement well beyond user stats
  const stricterRules = {
    ...DEFAULT_ELIGIBILITY_RULES,
    grandfatherExistingUsers: true,
    tiers: DEFAULT_ELIGIBILITY_RULES.tiers.map((t) =>
      t.tier === 3 ? { ...t, minXp: 5000 } : t
    ),
  };
  const grandfathered = evaluateEligibility(baseStats, stricterRules, 3);
  assert.equal(grandfathered.computedTier, 2);
  assert.equal(grandfathered.effectiveTier, 3);
  assert.equal(grandfathered.grandfathered, true);

  const revoked = evaluateEligibility(
    baseStats,
    { ...stricterRules, grandfatherExistingUsers: false },
    3
  );
  assert.equal(revoked.effectiveTier, 2);
  assert.equal(revoked.grandfathered, false);
});

test('RBAC role helpers and feature flags enforce maintenance, role, and eligibility gates', () => {
  assert.equal(hasRoleAccess('user', 'admin'), false);
  assert.equal(hasRoleAccess('moderator', 'moderator'), true);
  assert.equal(hasRoleAccess('admin', 'moderator'), true);
  assert.equal(hasRoleAccess('super_admin', 'admin'), true);
  assert.equal(isStaffRole('user'), false);
  assert.equal(isStaffRole('moderator'), true);
  assert.equal(isAdminRole('moderator'), false);
  assert.equal(isAdminRole('admin'), true);

  const exp = isFeatureAvailable(DEFAULT_FEATURE_FLAGS, 'experimental', 'user', 3);
  assert.equal(exp.available, false);

  const specialLocked = isFeatureAvailable(DEFAULT_FEATURE_FLAGS, 'special_events', 'user', 0);
  assert.equal(specialLocked.available, false);
  const specialOpen = isFeatureAvailable(DEFAULT_FEATURE_FLAGS, 'special_events', 'user', 1);
  assert.equal(specialOpen.available, true);

  const flagsWithMaint = DEFAULT_FEATURE_FLAGS.map((f) =>
    f.key === 'maintenance_mode' ? { ...f, enabled: true } : f
  );
  assert.equal(isFeatureAvailable(flagsWithMaint, 'cloud_sync', 'user', 3).available, false);
  assert.equal(isFeatureAvailable(flagsWithMaint, 'cloud_sync', 'admin', 0).available, true);
});

test('sanitizeSafeUrl permits only https and approved local asset paths', () => {
  assert.equal(sanitizeSafeUrl('https://example.com/img.png'), 'https://example.com/img.png');
  assert.equal(sanitizeSafeUrl('/src/assets/images/test.jpg'), '/src/assets/images/test.jpg');
  assert.equal(sanitizeSafeUrl('/assets/pic.png'), '/assets/pic.png');
  assert.equal(sanitizeSafeUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeSafeUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeSafeUrl('http://insecure.example.com/a.png'), null);
});

test('cloudSyncEngine hashes deterministically, detects conflicts, and merges without XP duplication', () => {
  const a = createEmptySnapshot({ displayName: 'Alice' });
  a.exportedAt = '2027-01-01T00:00:00.000Z';
  const aLater = { ...a, exportedAt: '2027-01-02T00:00:00.000Z' };
  assert.equal(computeSnapshotContentHash(a), computeSnapshotContentHash(aLater));

  a.habits.push({
    id: 'h1',
    title: 'Read 10 pages',
    category: 'Learning',
    attributeKey: 'knowledge',
    xpReward: 20,
    targetDaysPerWeek: 5,
    createdAt: '2027-01-01T00:00:00.000Z',
    archived: false,
  });
  a.xpEvents.push({
    id: 'xp1',
    sourceId: 'h1',
    sourceType: 'habit',
    idempotencyKey: 'habit:h1:2027-01-01',
    localDate: '2027-01-01',
    amount: 20,
    reason: 'Completed Read',
    timestamp: '2027-01-01T10:00:00.000Z',
  });

  const b = createEmptySnapshot({ displayName: 'Alice' });
  b.habits.push({
    id: 'h2',
    title: 'Walk 20 min',
    category: 'Health',
    attributeKey: 'physical_fitness',
    xpReward: 20,
    targetDaysPerWeek: 5,
    createdAt: '2027-01-01T00:00:00.000Z',
    archived: false,
  });
  // Duplicate idempotencyKey with different id — must NOT double-award XP!
  b.xpEvents.push({
    id: 'xp1_dup',
    sourceId: 'h1',
    sourceType: 'habit',
    idempotencyKey: 'habit:h1:2027-01-01',
    localDate: '2027-01-01',
    amount: 20,
    reason: 'Completed Read',
    timestamp: '2027-01-01T10:00:00.000Z',
  });
  b.xpEvents.push({
    id: 'xp2',
    sourceId: 'h2',
    sourceType: 'habit',
    idempotencyKey: 'habit:h2:2027-01-01',
    localDate: '2027-01-01',
    amount: 20,
    reason: 'Completed Walk',
    timestamp: '2027-01-01T11:00:00.000Z',
  });

  const hashA = computeSnapshotContentHash(a);
  const hashB = computeSnapshotContentHash(b);
  assert.notEqual(hashA, hashB);

  assert.equal(
    decideSyncAction({
      localHash: hashA,
      cloudHash: hashB,
      lastSyncedHash: null,
      localIsEmpty: false,
      cloudIsEmpty: false,
    }),
    'conflict'
  );
  assert.equal(
    decideSyncAction({
      localHash: hashA,
      cloudHash: hashB,
      lastSyncedHash: hashB,
      localIsEmpty: false,
      cloudIsEmpty: false,
    }),
    'push'
  );
  assert.equal(
    decideSyncAction({
      localHash: hashA,
      cloudHash: hashB,
      lastSyncedHash: hashA,
      localIsEmpty: false,
      cloudIsEmpty: false,
    }),
    'pull'
  );

  const merged = mergeSnapshotsSafely(a, b);
  assert.equal(merged.habits.length, 2);
  assert.equal(merged.xpEvents.length, 2);
  assert.equal(
    merged.xpEvents.reduce((s, e) => s + e.amount, 0),
    40
  );
});

test('engagementEngine computes accurate weekly review summary', () => {
  const snap = createEmptySnapshot();
  snap.habits.push({
    id: 'h1',
    title: 'Meditate',
    category: 'Mind',
    attributeKey: 'mental_strength',
    xpReward: 15,
    targetDaysPerWeek: 5,
    createdAt: '2027-01-01T00:00:00.000Z',
    archived: false,
  });
  snap.habitLogs.push(
    {
      id: 'l1',
      habitId: 'h1',
      date: '2027-01-01',
      completed: true,
      completedAt: '2027-01-01T08:00:00.000Z',
    },
    {
      id: 'l2',
      habitId: 'h1',
      date: '2026-12-31',
      completed: true,
      completedAt: '2026-12-31T08:00:00.000Z',
    }
  );
  snap.studySessions.push({
    id: 's1',
    subject: 'TypeScript',
    durationMinutes: 45,
    notes: '',
    date: '2027-01-01',
    createdAt: '2027-01-01T09:00:00.000Z',
  });
  snap.xpEvents.push({
    id: 'e1',
    sourceId: 'h1',
    sourceType: 'habit',
    localDate: '2027-01-01',
    amount: 30,
    reason: 'Habits',
    timestamp: '2027-01-01T08:00:00.000Z',
  });

  const summary = computeWeeklyReviewSummary(snap, '2027-01-01');
  assert.equal(summary.habitsCompleted, 2);
  assert.equal(summary.habitsTarget, 5);
  assert.equal(summary.consistencyPercent, 40);
  assert.equal(summary.studyMinutes, 45);
  assert.equal(summary.xpEarned, 30);
  assert.equal(summary.activeDays, 2);
  assert.ok(summary.attentionAreas.length >= 1);
});
