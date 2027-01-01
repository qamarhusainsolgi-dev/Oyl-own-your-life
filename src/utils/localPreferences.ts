const LAST_BACKUP_KEY = 'oyl_last_backup_at';
const BACKUP_REMINDER_DISMISSED_KEY = 'oyl_backup_reminder_dismissed_at';
const WEEKLY_BACKUP_DISMISSED_KEY = 'oyl_weekly_backup_banner_dismissed_at';
const DAILY_REMINDER_KEY = 'oyl_daily_reminder_pref';
const LAST_REMINDER_DATE_KEY = 'oyl_daily_reminder_last_date';
const SOUND_EFFECTS_KEY = 'oyl_sound_effects_enabled';
const SOUND_THEME_KEY = 'oyl_sound_effects_theme';

const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

export type SoundThemePreset = 'soft_ambient' | 'retro_chime' | 'zen_bell';

export interface DailyReminderPref {
  enabled: boolean;
  time: string; // HH:MM
}

function safeRead(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeWrite(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function recordBackupExported(): void {
  safeWrite(LAST_BACKUP_KEY, new Date().toISOString());
}

export function getLastBackupDate(): string | null {
  return safeRead(LAST_BACKUP_KEY);
}

export function dismissBackupReminder(): void {
  safeWrite(BACKUP_REMINDER_DISMISSED_KEY, new Date().toISOString());
}

export function shouldShowBackupReminder(hasRecords: boolean): boolean {
  if (!hasRecords) return false;
  const now = Date.now();
  const dismissed = safeRead(BACKUP_REMINDER_DISMISSED_KEY);
  if (dismissed) {
    const dismissedMs = Date.parse(dismissed);
    if (Number.isFinite(dismissedMs) && now - dismissedMs < THIRTY_DAYS_MS) {
      return false;
    }
  }
  const lastBackup = safeRead(LAST_BACKUP_KEY);
  if (!lastBackup) return true;
  const backupMs = Date.parse(lastBackup);
  if (!Number.isFinite(backupMs)) return true;
  return now - backupMs >= THIRTY_DAYS_MS;
}

export function dismissWeeklyBackupReminder(): void {
  safeWrite(WEEKLY_BACKUP_DISMISSED_KEY, new Date().toISOString());
}

export function shouldShowWeeklyBackupReminder(hasRecords: boolean): boolean {
  if (!hasRecords) return false;
  const now = Date.now();
  const dismissed = safeRead(WEEKLY_BACKUP_DISMISSED_KEY);
  if (dismissed) {
    const dismissedMs = Date.parse(dismissed);
    if (Number.isFinite(dismissedMs) && now - dismissedMs < SEVEN_DAYS_MS) {
      return false;
    }
  }
  const lastBackup = safeRead(LAST_BACKUP_KEY);
  if (!lastBackup) return true;
  const backupMs = Date.parse(lastBackup);
  if (!Number.isFinite(backupMs)) return true;
  return now - backupMs >= SEVEN_DAYS_MS;
}

export function getDaysSinceLastBackup(): number | null {
  const lastBackup = safeRead(LAST_BACKUP_KEY);
  if (!lastBackup) return null;
  const backupMs = Date.parse(lastBackup);
  if (!Number.isFinite(backupMs)) return null;
  return Math.max(0, Math.floor((Date.now() - backupMs) / (24 * 60 * 60 * 1000)));
}

export function getDailyReminderPref(): DailyReminderPref {
  const raw = safeRead(DAILY_REMINDER_KEY);
  if (!raw) return { enabled: false, time: '20:00' };
  try {
    const parsed = JSON.parse(raw) as Partial<DailyReminderPref>;
    return {
      enabled: Boolean(parsed.enabled),
      time:
        typeof parsed.time === 'string' && /^\d{2}:\d{2}$/.test(parsed.time)
          ? parsed.time
          : '20:00',
    };
  } catch {
    return { enabled: false, time: '20:00' };
  }
}

export function saveDailyReminderPref(pref: DailyReminderPref): void {
  safeWrite(DAILY_REMINDER_KEY, JSON.stringify(pref));
}

export function canUseBrowserNotifications(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function maybeTriggerLocalDailyReminder(): void {
  const pref = getDailyReminderPref();
  if (!pref.enabled || !canUseBrowserNotifications()) return;
  if (Notification.permission !== 'granted') return;

  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const today = `${y}-${m}-${d}`;
  if (safeRead(LAST_REMINDER_DATE_KEY) === today) return;

  const [targetHour, targetMinute] = pref.time.split(':').map(Number);
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const targetMinutes = targetHour * 60 + targetMinute;
  if (currentMinutes < targetMinutes) return;

  try {
    new Notification('OYL — Daily check-in', {
      body: 'Take a moment to check off today’s habits or tasks.',
      icon: '/icon.svg',
    });
    safeWrite(LAST_REMINDER_DATE_KEY, today);
  } catch {
    // Notifications may be blocked inside restricted WebViews
  }
}

export function getSoundEffectsEnabled(): boolean {
  return safeRead(SOUND_EFFECTS_KEY) === 'true';
}

export function saveSoundEffectsEnabled(enabled: boolean): void {
  safeWrite(SOUND_EFFECTS_KEY, enabled ? 'true' : 'false');
}

export function getSoundThemePreset(): SoundThemePreset {
  const raw = safeRead(SOUND_THEME_KEY);
  if (raw === 'retro_chime' || raw === 'soft_ambient' || raw === 'zen_bell') {
    return raw;
  }
  return 'soft_ambient';
}

export function saveSoundThemePreset(preset: SoundThemePreset): void {
  safeWrite(SOUND_THEME_KEY, preset);
}

const THEME_PREF_KEY = 'oyl_theme_preference';
const PINNED_MODULES_KEY = 'oyl_pinned_home_modules';

export type ThemePreference = 'light' | 'dark' | 'system';

export const DEFAULT_PINNED_MODULES = [
  'goals',
  'habits',
  'missions',
  'learning',
  'fitness',
  'finance',
] as const;

export function getThemePreference(): ThemePreference {
  const raw = safeRead(THEME_PREF_KEY);
  if (raw === 'light' || raw === 'dark' || raw === 'system') return raw;
  return 'light';
}

export function resolveEffectiveTheme(pref: ThemePreference): 'light' | 'dark' {
  if (pref === 'dark') return 'dark';
  if (pref === 'light') return 'light';
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  return 'light';
}

export function applyThemeToDocument(pref: ThemePreference): 'light' | 'dark' {
  const effective = resolveEffectiveTheme(pref);
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', effective === 'dark');
    document.documentElement.style.colorScheme = effective;
    const statusBarColor = effective === 'dark' ? '#0D0D10' : '#FAFAFA';
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', statusBarColor);
    });
    const appleStatus = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (appleStatus) {
      appleStatus.setAttribute('content', effective === 'dark' ? 'black-translucent' : 'default');
    }
  }
  return effective;
}

export function saveThemePreference(pref: ThemePreference): 'light' | 'dark' {
  safeWrite(THEME_PREF_KEY, pref);
  return applyThemeToDocument(pref);
}

export function getPinnedModules(): string[] {
  const raw = safeRead(PINNED_MODULES_KEY);
  if (!raw) return [...DEFAULT_PINNED_MODULES];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0 && parsed.every((x) => typeof x === 'string')) {
      return Array.from(new Set(parsed)).slice(0, 6);
    }
  } catch {
    // Fallback to defaults
  }
  return [...DEFAULT_PINNED_MODULES];
}

export function savePinnedModules(ids: string[]): string[] {
  const cleaned = Array.from(new Set(ids.filter((x) => typeof x === 'string' && x.trim().length > 0))).slice(0, 6);
  safeWrite(PINNED_MODULES_KEY, JSON.stringify(cleaned));
  return cleaned;
}

