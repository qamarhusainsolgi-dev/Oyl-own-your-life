import {
  ATTRIBUTE_DEFINITIONS,
  getDefaultStreakFreezeState,
  normalizeStreakFreezeState,
  VALID_ATTRIBUTE_KEYS,
} from '../engine/progression';
import { isValidAvatarDataUrl } from '../utils/avatar';
import type {
  AttributeKey,
  EvolveDatabaseSnapshot,
  StreakFreezeState,
  UserPreferences,
} from '../types/evolve';

const DB_NAME = 'evolve_personal_os_db';
const DB_VERSION = 1;
const STORE_NAME = 'app_state';
const STATE_KEY = 'snapshot_v1';
const PREFS_STORAGE_KEY = 'evolve_preferences_v1';

export const SUPPORTED_SNAPSHOT_VERSIONS = [1] as const;
export const MAX_BACKUP_BYTES = 10 * 1024 * 1024; // 10 MB UTF-8 safety limit

export const DEFAULT_PREFERENCES: UserPreferences = {
  displayName: 'Operator',
  motto: 'Own your life. Build steady progress.',
  dailyXpTarget: 150,
  currencySymbol: '$',
  aiApiEndpoint: '',
  aiModel: '',
  aiApiKeyConfigured: false,
  onboardingCompleted: false,
  selectedLifeAreas: ['discipline', 'knowledge', 'physical_fitness', 'productivity'],
  avatarInitial: 'O',
};

export interface BackupSummary {
  version: number;
  exportedAt: string;
  displayName: string;
  totalXp: number;
  xpEventsCount: number;
  goalsCount: number;
  habitsCount: number;
  habitLogsCount: number;
  missionsCount: number;
  tasksCount: number;
  studySessionsCount: number;
  learningObjectivesCount: number;
  readingItemsCount: number;
  workoutsCount: number;
  skillsCount: number;
  financeEntriesCount: number;
  journalEntriesCount: number;
  challengesCount: number;
  streakFreezeAvailable: number;
  streakFreezeFrozenCount: number;
  byteSize: number;
}

export interface BackupPreview {
  snapshot: EvolveDatabaseSnapshot;
  summary: BackupSummary;
}

export type LoadSnapshotResult =
  | { status: 'ok'; snapshot: EvolveDatabaseSnapshot }
  | { status: 'empty'; snapshot: EvolveDatabaseSnapshot }
  | { status: 'error'; error: string };

const REQUIRED_ARRAY_FIELDS: (keyof EvolveDatabaseSnapshot)[] = [
  'attributes',
  'attributeHistory',
  'xpEvents',
  'goals',
  'dailyPlanTasks',
  'weeklyReviews',
  'habits',
  'habitLogs',
  'missions',
  'studySessions',
  'readingItems',
  'knowledgeNotes',
  'workouts',
  'physicalLogs',
  'skills',
  'financeEntries',
  'savingsGoals',
  'businessIdeas',
  'journalEntries',
  'personalChallenges',
];

const OPTIONAL_ARRAY_FIELDS: (keyof EvolveDatabaseSnapshot)[] = [
  'learningSubjects',
  'learningObjectives',
  'levelHistory',
  'achievementUnlocks',
];

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isValidCalendarDate(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

function isValidTimestamp(value: string): boolean {
  if (!value.trim()) return false;
  return !Number.isNaN(Date.parse(value));
}

function getUtf8ByteLength(text: string): number {
  if (typeof TextEncoder !== 'undefined') {
    return new TextEncoder().encode(text).byteLength;
  }
  return text.length;
}

function ensureUniqueRecordIds(
  items: unknown[],
  fieldName: string
): Set<string> {
  const ids = new Set<string>();
  for (let i = 0; i < items.length; i++) {
    const raw = items[i];
    if (!isPlainObject(raw)) {
      throw new Error(`Backup field "${fieldName}" contains a non-object record at index ${i}.`);
    }
    if (!isNonEmptyString(raw.id)) {
      throw new Error(`Backup field "${fieldName}" contains a missing or invalid record ID at index ${i}.`);
    }
    if (ids.has(raw.id)) {
      throw new Error(`Backup field "${fieldName}" contains duplicate ID "${raw.id}".`);
    }
    ids.add(raw.id);
  }
  return ids;
}

function assertOptionalDate(value: unknown, fieldLabel: string): void {
  if (value === undefined || value === '') return;
  if (typeof value !== 'string' || !isValidCalendarDate(value)) {
    throw new Error(`Backup field "${fieldLabel}" contains an invalid date: ${String(value)}.`);
  }
}

function assertOptionalTimestamp(value: unknown, fieldLabel: string): void {
  if (value === undefined || value === '') return;
  if (typeof value !== 'string' || !isValidTimestamp(value)) {
    throw new Error(`Backup field "${fieldLabel}" contains an invalid timestamp: ${String(value)}.`);
  }
}

function assertNumberInRange(
  value: unknown,
  fieldLabel: string,
  min: number,
  max?: number
): void {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < min || (max !== undefined && value > max)) {
    const range = max !== undefined ? `${min}–${max}` : `>= ${min}`;
    throw new Error(`Backup field "${fieldLabel}" must be a finite number in range ${range}.`);
  }
}

export function loadPreferences(): UserPreferences {
  try {
    if (typeof localStorage === 'undefined') return { ...DEFAULT_PREFERENCES };
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PREFERENCES };
    const parsed = JSON.parse(raw) as unknown;
    if (!isPlainObject(parsed)) return { ...DEFAULT_PREFERENCES };
    const prefs = parsed as Partial<UserPreferences>;
    return {
      ...DEFAULT_PREFERENCES,
      ...prefs,
      selectedLifeAreas: Array.isArray(prefs.selectedLifeAreas)
        ? (prefs.selectedLifeAreas.filter((k) =>
            VALID_ATTRIBUTE_KEYS.has(String(k))
          ) as AttributeKey[])
        : DEFAULT_PREFERENCES.selectedLifeAreas,
    };
  } catch {
    return { ...DEFAULT_PREFERENCES };
  }
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore localStorage quota/availability errors; IndexedDB snapshot remains authoritative
  }
}

function clearPreferences(): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(PREFS_STORAGE_KEY);
  } catch {
    // Ignore localStorage errors after confirmed DB commit
  }
}

export function createEmptySnapshot(overrides?: Partial<UserPreferences>): EvolveDatabaseSnapshot {
  const now = new Date().toISOString();
  const basePrefs = loadPreferences();
  return {
    version: 1,
    exportedAt: now,
    preferences: { ...basePrefs, ...overrides },
    attributes: ATTRIBUTE_DEFINITIONS.map((def) => ({
      key: def.key,
      score: 0,
      updatedAt: now,
    })),
    attributeHistory: [],
    xpEvents: [],
    goals: [],
    dailyPlanTasks: [],
    weeklyReviews: [],
    habits: [],
    habitLogs: [],
    missions: [],
    studySessions: [],
    learningSubjects: [],
    learningObjectives: [],
    readingItems: [],
    knowledgeNotes: [],
    workouts: [],
    physicalLogs: [],
    skills: [],
    financeEntries: [],
    savingsGoals: [],
    businessIdeas: [],
    journalEntries: [],
    personalChallenges: [],
    levelHistory: [],
    achievementUnlocks: [],
    streakFreeze: getDefaultStreakFreezeState(),
  };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is unavailable in this browser context.'));
      return;
    }

    let settled = false;
    let request: IDBOpenDBRequest;
    try {
      request = indexedDB.open(DB_NAME, DB_VERSION);
    } catch (err) {
      reject(err instanceof Error ? err : new Error('Unable to initialize IndexedDB request.'));
      return;
    }

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onblocked = () => {
      if (!settled) {
        settled = true;
        reject(
          new Error(
            'Local database connection is blocked by another open tab or window. Close duplicate tabs and retry.'
          )
        );
      }
    };

    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => {
        try {
          db.close();
        } catch {
          // Ignore close errors
        }
      };
      if (settled) {
        try {
          db.close();
        } catch {
          // Ignore late close errors
        }
        return;
      }
      settled = true;
      resolve(db);
    };

    request.onerror = () => {
      if (!settled) {
        settled = true;
        reject(request.error ?? new Error('Unable to open local IndexedDB database.'));
      }
    };
  });
}

function safeCloseDb(db: IDBDatabase | null): void {
  if (!db) return;
  try {
    db.close();
  } catch {
    // Ignore close errors
  }
}

/**
 * Validates and normalizes an imported or stored JSON payload strictly before any DB write.
 * Prevents corrupted, wrong-version, duplicate-ID, or cross-reference-broken backups from overwriting user data.
 */
export function validateAndNormalizeSnapshot(raw: unknown): EvolveDatabaseSnapshot {
  if (!isPlainObject(raw)) {
    throw new Error('Backup must be a valid JSON object.');
  }
  const obj = raw;

  if (obj.version !== undefined) {
    if (
      typeof obj.version !== 'number' ||
      !Number.isInteger(obj.version) ||
      !(SUPPORTED_SNAPSHOT_VERSIONS as readonly number[]).includes(obj.version)
    ) {
      throw new Error(`Unsupported backup version: ${String(obj.version)}. Expected version 1.`);
    }
  }

  assertOptionalTimestamp(obj.exportedAt, 'exportedAt');

  if (obj.preferences !== undefined && !isPlainObject(obj.preferences)) {
    throw new Error('Backup field "preferences" must be an object.');
  }
  if (isPlainObject(obj.preferences)) {
    const p = obj.preferences;
    if (p.displayName !== undefined && typeof p.displayName !== 'string') {
      throw new Error('Backup preference "displayName" must be a string.');
    }
    if (p.motto !== undefined && typeof p.motto !== 'string') {
      throw new Error('Backup preference "motto" must be a string.');
    }
    if (p.currencySymbol !== undefined && typeof p.currencySymbol !== 'string') {
      throw new Error('Backup preference "currencySymbol" must be a string.');
    }
    if (p.dailyXpTarget !== undefined) {
      assertNumberInRange(p.dailyXpTarget, 'preferences.dailyXpTarget', 25, 100000);
    }
    if (p.selectedLifeAreas !== undefined && !Array.isArray(p.selectedLifeAreas)) {
      throw new Error('Backup preference "selectedLifeAreas" must be an array.');
    }
    if (p.avatarPreset !== undefined && typeof p.avatarPreset !== 'string') {
      throw new Error('Backup preference "avatarPreset" must be a string.');
    }
    if (p.avatarDataUrl !== undefined && p.avatarDataUrl !== '' && !isValidAvatarDataUrl(p.avatarDataUrl)) {
      throw new Error('Backup preference "avatarDataUrl" must be a valid local JPG/PNG/WebP image.');
    }
  }

  // Attributes validation (no duplicate keys, canonical keys, finite non-negative scores)
  if (!Array.isArray(obj.attributes) || obj.attributes.length === 0) {
    throw new Error('Backup is missing a valid attributes list.');
  }
  const seenAttrKeys = new Set<string>();
  for (const attr of obj.attributes) {
    if (!isPlainObject(attr)) {
      throw new Error('Backup contains a malformed attribute entry.');
    }
    if (typeof attr.key !== 'string' || !VALID_ATTRIBUTE_KEYS.has(attr.key)) {
      throw new Error(`Backup contains unknown attribute key: ${String(attr.key)}.`);
    }
    if (seenAttrKeys.has(attr.key)) {
      throw new Error(`Backup contains duplicate attribute key: ${attr.key}.`);
    }
    seenAttrKeys.add(attr.key);
    assertNumberInRange(attr.score, `attributes.${attr.key}.score`, 0);
    assertOptionalTimestamp(attr.updatedAt, `attributes.${attr.key}.updatedAt`);
  }

  // Ensure all required and optional collection fields are arrays if provided
  for (const field of REQUIRED_ARRAY_FIELDS) {
    if (obj[field] !== undefined && !Array.isArray(obj[field])) {
      throw new Error(`Backup field "${field}" must be an array.`);
    }
  }
  for (const field of OPTIONAL_ARRAY_FIELDS) {
    if (obj[field] !== undefined && !Array.isArray(obj[field])) {
      throw new Error(`Backup field "${field}" must be an array.`);
    }
  }

  // Validate learningSubjects items
  if (Array.isArray(obj.learningSubjects)) {
    for (let i = 0; i < obj.learningSubjects.length; i++) {
      if (!isNonEmptyString(obj.learningSubjects[i])) {
        throw new Error(`Backup field "learningSubjects" contains an invalid entry at index ${i}.`);
      }
    }
  }

  // Validate unique IDs across record collections
  const habitsArr = (obj.habits as unknown[] | undefined) ?? [];
  const habitIds = ensureUniqueRecordIds(habitsArr, 'habits');
  for (const h of habitsArr) {
    const rec = h as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup habit is missing a title.');
    if (rec.description !== undefined && typeof rec.description !== 'string') {
      throw new Error(`Backup habit "${String(rec.id)}" has an invalid description.`);
    }
    if (rec.attributeKey !== undefined && (typeof rec.attributeKey !== 'string' || !VALID_ATTRIBUTE_KEYS.has(rec.attributeKey))) {
      throw new Error(`Backup habit "${String(rec.id)}" has an unknown attribute key.`);
    }
    if (rec.xpReward !== undefined) assertNumberInRange(rec.xpReward, `habits.${String(rec.id)}.xpReward`, 0, 10000);
    if (rec.targetDaysPerWeek !== undefined) {
      assertNumberInRange(rec.targetDaysPerWeek, `habits.${String(rec.id)}.targetDaysPerWeek`, 1, 7);
    }
    if (rec.archived !== undefined && typeof rec.archived !== 'boolean') {
      throw new Error(`Backup habit "${String(rec.id)}" has an invalid archived flag.`);
    }
    assertOptionalTimestamp(rec.createdAt, `habits.${String(rec.id)}.createdAt`);
  }

  const habitLogsArr = (obj.habitLogs as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(habitLogsArr, 'habitLogs');
  for (const log of habitLogsArr) {
    const rec = log as Record<string, unknown>;
    if (!isNonEmptyString(rec.habitId) || !habitIds.has(rec.habitId)) {
      throw new Error(`Backup habit log "${String(rec.id)}" references missing habit "${String(rec.habitId)}".`);
    }
    assertOptionalDate(rec.date, `habitLogs.${String(rec.id)}.date`);
    if (typeof rec.completed !== 'boolean') {
      throw new Error(`Backup habit log "${String(rec.id)}" has an invalid completed flag.`);
    }
    if (rec.skipped !== undefined && typeof rec.skipped !== 'boolean') {
      throw new Error(`Backup habit log "${String(rec.id)}" has an invalid skipped flag.`);
    }
    assertOptionalTimestamp(rec.completedAt, `habitLogs.${String(rec.id)}.completedAt`);
  }

  const goalsArr = (obj.goals as unknown[] | undefined) ?? [];
  const goalIds = ensureUniqueRecordIds(goalsArr, 'goals');
  for (const g of goalsArr) {
    const rec = g as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup goal is missing a title.');
    if (rec.progress !== undefined) assertNumberInRange(rec.progress, `goals.${String(rec.id)}.progress`, 0, 100);
    if (rec.completed !== undefined && typeof rec.completed !== 'boolean') {
      throw new Error(`Backup goal "${String(rec.id)}" has an invalid completed flag.`);
    }
    if (rec.archived !== undefined && typeof rec.archived !== 'boolean') {
      throw new Error(`Backup goal "${String(rec.id)}" has an invalid archived flag.`);
    }
    if (
      rec.status !== undefined &&
      !['not_started', 'active', 'paused', 'completed'].includes(String(rec.status))
    ) {
      throw new Error(`Backup goal "${String(rec.id)}" has an unsupported status: ${String(rec.status)}.`);
    }
    assertOptionalDate(rec.targetDate, `goals.${String(rec.id)}.targetDate`);
    assertOptionalTimestamp(rec.createdAt, `goals.${String(rec.id)}.createdAt`);
    assertOptionalTimestamp(rec.completedAt, `goals.${String(rec.id)}.completedAt`);
    if (rec.milestones !== undefined) {
      if (!Array.isArray(rec.milestones)) {
        throw new Error(`Backup goal "${String(rec.id)}" milestones must be an array.`);
      }
      ensureUniqueRecordIds(rec.milestones, `goals.${String(rec.id)}.milestones`);
    }
  }

  const tasksArr = (obj.dailyPlanTasks as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(tasksArr, 'dailyPlanTasks');
  for (const t of tasksArr) {
    const rec = t as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup planner task is missing a title.');
    assertOptionalDate(rec.date, `dailyPlanTasks.${String(rec.id)}.date`);
    assertOptionalDate(rec.deadline, `dailyPlanTasks.${String(rec.id)}.deadline`);
    if (rec.priority !== undefined && !['low', 'medium', 'high'].includes(String(rec.priority))) {
      throw new Error(`Backup planner task "${String(rec.id)}" has an invalid priority.`);
    }
    if (rec.goalId !== undefined && rec.goalId !== '') {
      if (typeof rec.goalId !== 'string' || !goalIds.has(rec.goalId)) {
        throw new Error(`Backup planner task "${String(rec.id)}" references missing goal "${String(rec.goalId)}".`);
      }
    }
    assertOptionalTimestamp(rec.createdAt, `dailyPlanTasks.${String(rec.id)}.createdAt`);
  }

  const weeklyReviewsArr = (obj.weeklyReviews as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(weeklyReviewsArr, 'weeklyReviews');
  for (const r of weeklyReviewsArr) {
    const rec = r as Record<string, unknown>;
    assertOptionalDate(rec.weekStartDate, `weeklyReviews.${String(rec.id)}.weekStartDate`);
    if (rec.rating !== undefined) assertNumberInRange(rec.rating, `weeklyReviews.${String(rec.id)}.rating`, 1, 5);
    assertOptionalTimestamp(rec.createdAt, `weeklyReviews.${String(rec.id)}.createdAt`);
  }

  const missionsArr = (obj.missions as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(missionsArr, 'missions');
  for (const m of missionsArr) {
    const rec = m as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup mission is missing a title.');
    if (rec.xpReward !== undefined) assertNumberInRange(rec.xpReward, `missions.${String(rec.id)}.xpReward`, 0, 10000);
    if (rec.attributeKey !== undefined && (typeof rec.attributeKey !== 'string' || !VALID_ATTRIBUTE_KEYS.has(rec.attributeKey))) {
      throw new Error(`Backup mission "${String(rec.id)}" has an unknown attribute key.`);
    }
    assertOptionalDate(rec.deadline, `missions.${String(rec.id)}.deadline`);
    assertOptionalTimestamp(rec.createdAt, `missions.${String(rec.id)}.createdAt`);
  }

  const studyArr = (obj.studySessions as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(studyArr, 'studySessions');
  for (const s of studyArr) {
    const rec = s as Record<string, unknown>;
    if (!isNonEmptyString(rec.subject)) throw new Error('Backup study session is missing a subject.');
    if (rec.topic !== undefined && typeof rec.topic !== 'string') {
      throw new Error(`Backup study session "${String(rec.id)}" has an invalid topic.`);
    }
    assertNumberInRange(rec.durationMinutes, `studySessions.${String(rec.id)}.durationMinutes`, 1, 1440);
    assertOptionalDate(rec.date, `studySessions.${String(rec.id)}.date`);
    assertOptionalTimestamp(rec.createdAt, `studySessions.${String(rec.id)}.createdAt`);
  }

  const learningObjArr = (obj.learningObjectives as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(learningObjArr, 'learningObjectives');
  for (const lo of learningObjArr) {
    const rec = lo as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup learning objective is missing a title.');
    if (!isNonEmptyString(rec.subject)) throw new Error('Backup learning objective is missing a subject.');
    if (rec.progress !== undefined) assertNumberInRange(rec.progress, `learningObjectives.${String(rec.id)}.progress`, 0, 100);
    assertOptionalDate(rec.targetDate, `learningObjectives.${String(rec.id)}.targetDate`);
    assertOptionalTimestamp(rec.createdAt, `learningObjectives.${String(rec.id)}.createdAt`);
    if (rec.milestones !== undefined) {
      if (!Array.isArray(rec.milestones)) {
        throw new Error(`Backup learning objective "${String(rec.id)}" milestones must be an array.`);
      }
      ensureUniqueRecordIds(rec.milestones, `learningObjectives.${String(rec.id)}.milestones`);
    }
  }

  const readingArr = (obj.readingItems as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(readingArr, 'readingItems');
  for (const ri of readingArr) {
    const rec = ri as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup reading item is missing a title.');
    assertNumberInRange(rec.totalPages, `readingItems.${String(rec.id)}.totalPages`, 1);
    assertNumberInRange(rec.currentPage, `readingItems.${String(rec.id)}.currentPage`, 0, Number(rec.totalPages));
    assertOptionalTimestamp(rec.updatedAt, `readingItems.${String(rec.id)}.updatedAt`);
  }

  const notesArr = (obj.knowledgeNotes as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(notesArr, 'knowledgeNotes');
  for (const kn of notesArr) {
    const rec = kn as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup knowledge note is missing a title.');
    assertOptionalTimestamp(rec.createdAt, `knowledgeNotes.${String(rec.id)}.createdAt`);
  }

  const workoutsArr = (obj.workouts as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(workoutsArr, 'workouts');
  for (const w of workoutsArr) {
    const rec = w as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup workout is missing a title.');
    assertNumberInRange(rec.durationMinutes, `workouts.${String(rec.id)}.durationMinutes`, 1, 1440);
    assertOptionalDate(rec.date, `workouts.${String(rec.id)}.date`);
    assertOptionalTimestamp(rec.createdAt, `workouts.${String(rec.id)}.createdAt`);
  }

  const physLogsArr = (obj.physicalLogs as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(physLogsArr, 'physicalLogs');
  for (const pl of physLogsArr) {
    const rec = pl as Record<string, unknown>;
    assertOptionalDate(rec.date, `physicalLogs.${String(rec.id)}.date`);
    assertNumberInRange(rec.steps, `physicalLogs.${String(rec.id)}.steps`, 0);
    assertNumberInRange(rec.sleepHours, `physicalLogs.${String(rec.id)}.sleepHours`, 0, 24);
    if (rec.weightKg !== undefined) assertNumberInRange(rec.weightKg, `physicalLogs.${String(rec.id)}.weightKg`, 0.1, 1000);
    assertNumberInRange(rec.energyLevel, `physicalLogs.${String(rec.id)}.energyLevel`, 1, 5);
  }

  const skillsArr = (obj.skills as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(skillsArr, 'skills');
  for (const sk of skillsArr) {
    const rec = sk as Record<string, unknown>;
    if (!isNonEmptyString(rec.name)) throw new Error('Backup skill is missing a name.');
    assertNumberInRange(rec.practiceMinutes, `skills.${String(rec.id)}.practiceMinutes`, 0);
    if (rec.notes !== undefined && typeof rec.notes !== 'string') {
      throw new Error(`Backup skill "${String(rec.id)}" notes must be a string.`);
    }
    if (rec.roadmap !== undefined) {
      if (!Array.isArray(rec.roadmap)) {
        throw new Error(`Backup skill "${String(rec.id)}" roadmap must be an array.`);
      }
      ensureUniqueRecordIds(rec.roadmap, `skills.${String(rec.id)}.roadmap`);
    }
    if (rec.projects !== undefined && (!Array.isArray(rec.projects) || rec.projects.some((p) => typeof p !== 'string'))) {
      throw new Error(`Backup skill "${String(rec.id)}" projects must be an array of strings.`);
    }
    assertOptionalTimestamp(rec.createdAt, `skills.${String(rec.id)}.createdAt`);
  }

  const financeArr = (obj.financeEntries as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(financeArr, 'financeEntries');
  for (const fe of financeArr) {
    const rec = fe as Record<string, unknown>;
    if (rec.type !== 'income' && rec.type !== 'expense') {
      throw new Error(`Backup finance entry "${String(rec.id)}" has an invalid type.`);
    }
    assertNumberInRange(rec.amount, `financeEntries.${String(rec.id)}.amount`, 0);
    assertOptionalDate(rec.date, `financeEntries.${String(rec.id)}.date`);
    assertOptionalTimestamp(rec.createdAt, `financeEntries.${String(rec.id)}.createdAt`);
  }

  const savingsArr = (obj.savingsGoals as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(savingsArr, 'savingsGoals');
  for (const sg of savingsArr) {
    const rec = sg as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup savings goal is missing a title.');
    assertNumberInRange(rec.targetAmount, `savingsGoals.${String(rec.id)}.targetAmount`, 0);
    assertNumberInRange(rec.currentAmount, `savingsGoals.${String(rec.id)}.currentAmount`, 0);
    assertOptionalDate(rec.deadline, `savingsGoals.${String(rec.id)}.deadline`);
    assertOptionalTimestamp(rec.createdAt, `savingsGoals.${String(rec.id)}.createdAt`);
  }

  const businessArr = (obj.businessIdeas as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(businessArr, 'businessIdeas');
  for (const bi of businessArr) {
    const rec = bi as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup business idea is missing a title.');
    assertOptionalTimestamp(rec.createdAt, `businessIdeas.${String(rec.id)}.createdAt`);
  }

  const journalArr = (obj.journalEntries as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(journalArr, 'journalEntries');
  for (const je of journalArr) {
    const rec = je as Record<string, unknown>;
    assertOptionalDate(rec.date, `journalEntries.${String(rec.id)}.date`);
    assertNumberInRange(rec.mood, `journalEntries.${String(rec.id)}.mood`, 1, 5);
    assertOptionalTimestamp(rec.createdAt, `journalEntries.${String(rec.id)}.createdAt`);
  }

  const challengesArr = (obj.personalChallenges as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(challengesArr, 'personalChallenges');
  for (const ch of challengesArr) {
    const rec = ch as Record<string, unknown>;
    if (!isNonEmptyString(rec.title)) throw new Error('Backup challenge is missing a title.');
    assertNumberInRange(rec.durationDays, `personalChallenges.${String(rec.id)}.durationDays`, 1, 3650);
    assertNumberInRange(rec.completedDays, `personalChallenges.${String(rec.id)}.completedDays`, 0, Number(rec.durationDays));
    assertOptionalTimestamp(rec.createdAt, `personalChallenges.${String(rec.id)}.createdAt`);
  }

  const attrHistArr = (obj.attributeHistory as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(attrHistArr, 'attributeHistory');
  for (const ah of attrHistArr) {
    const rec = ah as Record<string, unknown>;
    if (typeof rec.attributeKey !== 'string' || !VALID_ATTRIBUTE_KEYS.has(rec.attributeKey)) {
      throw new Error(`Backup attribute history "${String(rec.id)}" has an unknown attribute key.`);
    }
    if (typeof rec.delta !== 'number' || !Number.isFinite(rec.delta)) {
      throw new Error(`Backup attribute history "${String(rec.id)}" has an invalid delta.`);
    }
    assertOptionalTimestamp(rec.timestamp, `attributeHistory.${String(rec.id)}.timestamp`);
  }

  // XP events: unique IDs, unique idempotency keys, valid amounts, correction cross-references
  const xpArr = (obj.xpEvents as unknown[] | undefined) ?? [];
  const xpEventIds = ensureUniqueRecordIds(xpArr, 'xpEvents');
  const seenIdempotencyKeys = new Set<string>();
  for (const ev of xpArr) {
    const e = ev as Record<string, unknown>;
    const isCorrection = e.sourceType === 'correction';
    if (
      !isNonEmptyString(e.id) ||
      !isNonEmptyString(e.sourceId) ||
      typeof e.amount !== 'number' ||
      !Number.isFinite(e.amount) ||
      (!isCorrection && e.amount < 0)
    ) {
      throw new Error('Backup contains an invalid XP event record.');
    }
    if (e.attributeKey !== undefined && (typeof e.attributeKey !== 'string' || !VALID_ATTRIBUTE_KEYS.has(e.attributeKey))) {
      throw new Error(`Backup XP event "${e.id}" has an unknown attribute key.`);
    }
    if (e.idempotencyKey !== undefined) {
      if (!isNonEmptyString(e.idempotencyKey)) {
        throw new Error(`Backup XP event "${e.id}" has an invalid idempotency key.`);
      }
      if (seenIdempotencyKeys.has(e.idempotencyKey)) {
        throw new Error(`Backup contains duplicate XP event idempotency key: "${e.idempotencyKey}".`);
      }
      seenIdempotencyKeys.add(e.idempotencyKey);
    }
    if (e.correctionOfEventId !== undefined) {
      if (typeof e.correctionOfEventId !== 'string' || !xpEventIds.has(e.correctionOfEventId)) {
        throw new Error(
          `Backup XP correction "${e.id}" references missing event "${String(e.correctionOfEventId)}".`
        );
      }
    }
    assertOptionalDate(e.localDate, `xpEvents.${e.id}.localDate`);
    assertOptionalTimestamp(e.timestamp, `xpEvents.${e.id}.timestamp`);
  }

  const levelHistArr = (obj.levelHistory as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(levelHistArr, 'levelHistory');
  for (const lv of levelHistArr) {
    const rec = lv as Record<string, unknown>;
    assertNumberInRange(rec.previousLevel, `levelHistory.${String(rec.id)}.previousLevel`, 1);
    assertNumberInRange(rec.newLevel, `levelHistory.${String(rec.id)}.newLevel`, 1);
    if (xpEventIds.size > 0 && isNonEmptyString(rec.triggerEventId) && !xpEventIds.has(rec.triggerEventId)) {
      throw new Error(
        `Backup level history "${String(rec.id)}" references missing XP event "${rec.triggerEventId}".`
      );
    }
    assertOptionalDate(rec.localDate, `levelHistory.${String(rec.id)}.localDate`);
    assertOptionalTimestamp(rec.timestamp, `levelHistory.${String(rec.id)}.timestamp`);
  }

  const achUnlocksArr = (obj.achievementUnlocks as unknown[] | undefined) ?? [];
  ensureUniqueRecordIds(achUnlocksArr, 'achievementUnlocks');
  for (const au of achUnlocksArr) {
    const rec = au as Record<string, unknown>;
    assertOptionalDate(rec.localDate, `achievementUnlocks.${String(rec.id)}.localDate`);
    assertOptionalTimestamp(rec.unlockedAt, `achievementUnlocks.${String(rec.id)}.unlockedAt`);
  }

  let normalizedStreakFreeze: StreakFreezeState = getDefaultStreakFreezeState();
  if (obj.streakFreeze !== undefined) {
    if (!isPlainObject(obj.streakFreeze)) {
      throw new Error('Backup field "streakFreeze" must be an object.');
    }
    const sf = obj.streakFreeze;
    let maxCap = 3;
    if (sf.maxCapacity !== undefined) {
      if (
        typeof sf.maxCapacity !== 'number' ||
        !Number.isInteger(sf.maxCapacity) ||
        sf.maxCapacity < 1 ||
        sf.maxCapacity > 100
      ) {
        throw new Error('Backup field "streakFreeze.maxCapacity" must be an integer between 1 and 100.');
      }
      maxCap = sf.maxCapacity;
    }
    if (sf.available !== undefined) {
      if (
        typeof sf.available !== 'number' ||
        !Number.isInteger(sf.available) ||
        sf.available < 0 ||
        sf.available > maxCap
      ) {
        throw new Error(
          `Backup field "streakFreeze.available" must be an integer in range 0–${maxCap}.`
        );
      }
    }
    if (sf.frozenDates !== undefined) {
      if (!Array.isArray(sf.frozenDates)) {
        throw new Error('Backup field "streakFreeze.frozenDates" must be an array.');
      }
      for (let i = 0; i < sf.frozenDates.length; i++) {
        const dt = sf.frozenDates[i];
        if (typeof dt !== 'string' || !isValidCalendarDate(dt)) {
          throw new Error(
            `Backup field "streakFreeze.frozenDates" contains an invalid date at index ${i}: ${String(dt)}.`
          );
        }
      }
    }
    if (sf.earnedMilestoneIds !== undefined) {
      if (
        !Array.isArray(sf.earnedMilestoneIds) ||
        sf.earnedMilestoneIds.some((id) => !isNonEmptyString(id))
      ) {
        throw new Error(
          'Backup field "streakFreeze.earnedMilestoneIds" must be an array of non-empty strings.'
        );
      }
    }
    if (sf.armedForMissedDay !== undefined && typeof sf.armedForMissedDay !== 'boolean') {
      throw new Error('Backup field "streakFreeze.armedForMissedDay" must be a boolean.');
    }
    assertOptionalTimestamp(sf.lastUpdatedAt, 'streakFreeze.lastUpdatedAt');
    normalizedStreakFreeze = normalizeStreakFreezeState(sf as Partial<StreakFreezeState>);
  }

  const empty = createEmptySnapshot();
  const incomingPrefs = isPlainObject(obj.preferences)
    ? (obj.preferences as Partial<UserPreferences>)
    : {};

  // Ensure all 10 canonical attributes exist while keeping stored scores
  const attrMap = new Map(
    (obj.attributes as EvolveDatabaseSnapshot['attributes']).map((a) => [a.key, a])
  );
  const now = new Date().toISOString();
  const normalizedAttributes = ATTRIBUTE_DEFINITIONS.map((def) => {
    const existing = attrMap.get(def.key);
    return existing
      ? { key: def.key, score: Math.max(0, existing.score), updatedAt: existing.updatedAt || now }
      : { key: def.key, score: 0, updatedAt: now };
  });

  const normalized: EvolveDatabaseSnapshot = {
    ...empty,
    ...(obj as Partial<EvolveDatabaseSnapshot>),
    version: 1,
    exportedAt: typeof obj.exportedAt === 'string' && obj.exportedAt ? obj.exportedAt : now,
    attributes: normalizedAttributes,
    streakFreeze: normalizedStreakFreeze,
    preferences: {
      ...empty.preferences,
      ...incomingPrefs,
      dailyXpTarget:
        typeof incomingPrefs.dailyXpTarget === 'number' && incomingPrefs.dailyXpTarget >= 25
          ? incomingPrefs.dailyXpTarget
          : empty.preferences.dailyXpTarget,
      selectedLifeAreas: Array.isArray(incomingPrefs.selectedLifeAreas)
        ? (incomingPrefs.selectedLifeAreas.filter((k) =>
            VALID_ATTRIBUTE_KEYS.has(String(k))
          ) as AttributeKey[])
        : empty.preferences.selectedLifeAreas,
      avatarDataUrl:
        incomingPrefs.avatarDataUrl && isValidAvatarDataUrl(incomingPrefs.avatarDataUrl)
          ? incomingPrefs.avatarDataUrl
          : undefined,
      avatarPreset:
        typeof incomingPrefs.avatarPreset === 'string' ? incomingPrefs.avatarPreset : undefined,
    },
  };

  return normalized;
}

export function summarizeSnapshot(snapshot: EvolveDatabaseSnapshot, byteSize = 0): BackupSummary {
  const totalXp = Math.max(0, snapshot.xpEvents.reduce((sum, e) => sum + e.amount, 0));
  return {
    version: snapshot.version,
    exportedAt: snapshot.exportedAt,
    displayName: snapshot.preferences.displayName || 'Operator',
    totalXp,
    xpEventsCount: snapshot.xpEvents.length,
    goalsCount: snapshot.goals.length,
    habitsCount: snapshot.habits.length,
    habitLogsCount: snapshot.habitLogs.length,
    missionsCount: snapshot.missions.length,
    tasksCount: snapshot.dailyPlanTasks.length,
    studySessionsCount: snapshot.studySessions.length,
    learningObjectivesCount: snapshot.learningObjectives?.length ?? 0,
    readingItemsCount: snapshot.readingItems.length,
    workoutsCount: snapshot.workouts.length,
    skillsCount: snapshot.skills.length,
    financeEntriesCount: snapshot.financeEntries.length,
    journalEntriesCount: snapshot.journalEntries.length,
    challengesCount: snapshot.personalChallenges.length,
    streakFreezeAvailable: snapshot.streakFreeze?.available ?? 0,
    streakFreezeFrozenCount: snapshot.streakFreeze?.frozenDates?.length ?? 0,
    byteSize,
  };
}

export function parseAndValidateBackup(jsonText: string): BackupPreview {
  const byteSize = getUtf8ByteLength(jsonText);
  if (byteSize > MAX_BACKUP_BYTES) {
    throw new Error('Backup file exceeds the 10 MB safety limit.');
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('Selected file is not valid JSON.');
  }
  const snapshot = validateAndNormalizeSnapshot(parsed);
  return {
    snapshot,
    summary: summarizeSnapshot(snapshot, byteSize),
  };
}

/**
 * Distinguishes genuinely empty first-install (key missing: undefined) from any IndexedDB read/open/validation error.
 * Never returns an empty fallback snapshot on error so callers cannot accidentally overwrite recoverable user data.
 */
export async function loadSnapshotFromIndexedDB(): Promise<LoadSnapshotResult> {
  let db: IDBDatabase | null = null;
  try {
    db = await openDatabase();
    return await new Promise<LoadSnapshotResult>((resolve, reject) => {
      let tx: IDBTransaction;
      try {
        tx = db!.transaction(STORE_NAME, 'readonly');
      } catch (txErr) {
        reject(txErr instanceof Error ? txErr : new Error('Failed to start read transaction.'));
        return;
      }

      let outcome: LoadSnapshotResult | null = null;
      let requestFailed: Error | null = null;

      tx.onerror = () => {
        reject(tx.error ?? requestFailed ?? new Error('IndexedDB read transaction failed.'));
      };
      tx.onabort = () => {
        reject(tx.error ?? requestFailed ?? new Error('IndexedDB read transaction was aborted.'));
      };
      tx.oncomplete = () => {
        if (outcome) {
          resolve(outcome);
        } else {
          reject(new Error('IndexedDB read transaction completed without returning a result.'));
        }
      };

      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => {
        if (req.result === undefined) {
          outcome = { status: 'empty', snapshot: createEmptySnapshot() };
          return;
        }
        try {
          const normalized = validateAndNormalizeSnapshot(req.result);
          const storedPrefs = loadPreferences();
          outcome = {
            status: 'ok',
            snapshot: {
              ...normalized,
              preferences: {
                ...normalized.preferences,
                ...storedPrefs,
                onboardingCompleted:
                  storedPrefs.onboardingCompleted || normalized.preferences.onboardingCompleted,
              },
            },
          };
        } catch (validationErr) {
          outcome = {
            status: 'error',
            error:
              validationErr instanceof Error
                ? validationErr.message
                : 'Stored data failed integrity validation.',
          };
        }
      };
      req.onerror = () => {
        requestFailed = req.error ?? new Error('Failed to read local snapshot from IndexedDB.');
      };
    });
  } catch (err) {
    return {
      status: 'error',
      error: err instanceof Error ? err.message : 'Unable to access local IndexedDB storage.',
    };
  } finally {
    safeCloseDb(db);
  }
}

async function putSnapshotCommitted(
  snapshot: EvolveDatabaseSnapshot,
  syncPrefsAfterCommit: boolean
): Promise<EvolveDatabaseSnapshot> {
  const toStore: EvolveDatabaseSnapshot = {
    ...snapshot,
    exportedAt: new Date().toISOString(),
  };

  let db: IDBDatabase | null = null;
  try {
    db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      let tx: IDBTransaction;
      try {
        tx = db!.transaction(STORE_NAME, 'readwrite');
      } catch (txErr) {
        reject(txErr instanceof Error ? txErr : new Error('Failed to start write transaction.'));
        return;
      }

      let requestError: Error | null = null;

      tx.oncomplete = () => resolve();
      tx.onerror = () => {
        reject(tx.error ?? requestError ?? new Error('Failed to commit snapshot to IndexedDB.'));
      };
      tx.onabort = () => {
        reject(tx.error ?? requestError ?? new Error('IndexedDB write transaction was aborted.'));
      };

      const store = tx.objectStore(STORE_NAME);
      const req = store.put(toStore, STATE_KEY);
      req.onerror = () => {
        requestError = req.error ?? new Error('Failed to write snapshot to IndexedDB.');
      };
    });

    if (syncPrefsAfterCommit) {
      savePreferences(toStore.preferences);
    }
    return toStore;
  } finally {
    safeCloseDb(db);
  }
}

export async function saveSnapshotToIndexedDB(snapshot: EvolveDatabaseSnapshot): Promise<void> {
  await putSnapshotCommitted(snapshot, true);
}

/**
 * Validates and restores a backup snapshot inside a single atomic IndexedDB readwrite transaction.
 * Never clears existing data before committing; if validation or the transaction fails, prior data remains intact.
 */
export async function restoreSnapshotAtomically(
  rawSnapshot: EvolveDatabaseSnapshot
): Promise<EvolveDatabaseSnapshot> {
  const validated = validateAndNormalizeSnapshot(rawSnapshot);
  return await putSnapshotCommitted(validated, true);
}

/**
 * Commits a clean snapshot to IndexedDB first, clearing localStorage preferences only after transaction commit succeeds.
 */
export async function resetIndexedDB(): Promise<EvolveDatabaseSnapshot> {
  const fresh: EvolveDatabaseSnapshot = {
    ...createEmptySnapshot({ onboardingCompleted: true }),
    preferences: { ...DEFAULT_PREFERENCES, onboardingCompleted: true },
  };
  const committed = await putSnapshotCommitted(fresh, false);
  clearPreferences();
  savePreferences(committed.preferences);
  return committed;
}

/**
 * Serializes IndexedDB snapshot writes in strict FIFO order so overlapping updates or flush triggers
 * cannot race and overwrite a newer snapshot with an older one.
 */
export class SnapshotWriteQueue {
  private readonly writer: (snapshot: EvolveDatabaseSnapshot) => Promise<void>;
  private running = false;
  private pending: {
    snapshot: EvolveDatabaseSnapshot;
    waiters: Array<{ resolve: () => void; reject: (err: unknown) => void }>;
  } | null = null;
  private currentPromise: Promise<void> | null = null;

  constructor(writer: (snapshot: EvolveDatabaseSnapshot) => Promise<void> = saveSnapshotToIndexedDB) {
    this.writer = writer;
  }

  enqueue(snapshot: EvolveDatabaseSnapshot): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      if (this.pending) {
        // Coalesce intermediate unstarted snapshots so the latest state always wins
        this.pending.snapshot = snapshot;
        this.pending.waiters.push({ resolve, reject });
      } else {
        this.pending = { snapshot, waiters: [{ resolve, reject }] };
      }
      if (!this.running) {
        this.currentPromise = this.drain();
      }
    });
  }

  hasPending(): boolean {
    return this.running || this.pending !== null;
  }

  async waitForIdle(): Promise<void> {
    if (this.currentPromise) {
      await this.currentPromise.catch(() => undefined);
    }
  }

  private async drain(): Promise<void> {
    this.running = true;
    try {
      while (this.pending) {
        const batch = this.pending;
        this.pending = null;
        try {
          await this.writer(batch.snapshot);
          for (const w of batch.waiters) w.resolve();
        } catch (err) {
          for (const w of batch.waiters) w.reject(err);
        }
      }
    } finally {
      this.running = false;
      this.currentPromise = null;
    }
  }
}
