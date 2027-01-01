import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  Camera,
  Check,
  ChevronRight,
  CloudUpload,
  Coins,
  Download,
  ExternalLink,
  Moon,
  Sun,
  Monitor,
  Target,
  Upload,
  UserRoundPen,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  ConfirmationDialog,
  LevelBadge,
  ProfileAvatar,
} from '../components/DesignSystem';
import { AvatarPickerModal } from '../components/AvatarPickerModal';
import { AccountSyncPanel } from '../components/AccountSyncPanel';
import { Button, Input, Modal, SectionHeader, SegmentedTabs, Surface } from '../components/UI';
import { useEvolve } from '../context/EvolveContext';
import {
  AETHERIA_UPDATED_EVENT,
  getEquippedCosmetics,
  loadAetheriaProgress,
} from '../engine/aetheriaEngine';
import { ATTRIBUTE_DEFINITIONS } from '../engine/progression';
import { exportJsonBackup } from '../platform/backupIo';
import { configureNativeChrome } from '../platform/nativeBridge';
import { summarizeSnapshot, type BackupPreview } from '../db/indexedDb';
import {
  canUseBrowserNotifications,
  dismissWeeklyBackupReminder,
  getDailyReminderPref,
  getDaysSinceLastBackup,
  getLastBackupDate,
  getSoundEffectsEnabled,
  getSoundThemePreset,
  getThemePreference,
  recordBackupExported,
  saveDailyReminderPref,
  saveSoundEffectsEnabled,
  saveSoundThemePreset,
  saveThemePreference,
  shouldShowWeeklyBackupReminder,
  type SoundThemePreset,
  type ThemePreference,
} from '../utils/localPreferences';
import { playHabitCompleteChime, SOUND_THEME_OPTIONS } from '../utils/soundEffects';
import type { AttributeKey, NavSection } from '../types/evolve';

type ProfileTab = 'general' | 'account' | 'audio_theme' | 'backup';

export const ProfileView: React.FC<{
  onNavigate?: (section: NavSection) => void;
}> = ({ onNavigate }) => {
  const {
    data,
    levelInfo,
    totalXp,
    streakFreeze,
    storageStatus,
    storageError,
    retrySaveToStorage,
    achievementCollection,
    updatePreferences,
    exportSnapshotJson,
    previewBackupJson,
    restoreValidatedSnapshot,
    resetAllData,
  } = useEvolve();

  const [tab, setTab] = useState<ProfileTab>('general');
  const [displayName, setDisplayName] = useState(data.preferences.displayName);
  const [motto, setMotto] = useState(data.preferences.motto);
  const [dailyXpTarget, setDailyXpTarget] = useState(data.preferences.dailyXpTarget);
  const [currencySymbol, setCurrencySymbol] = useState(data.preferences.currencySymbol);
  const [statusMessage, setStatusMessage] = useState('');
  const [statusIsError, setStatusIsError] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [restorePreview, setRestorePreview] = useState<BackupPreview | null>(null);
  const [isRestoring, setIsRestoring] = useState(false);
  const [lastBackupDate, setLastBackupDate] = useState<string | null>(() => getLastBackupDate());
  const [reminderPref, setReminderPref] = useState(() => getDailyReminderPref());
  const [reminderNotice, setReminderNotice] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(() => getSoundEffectsEnabled());
  const [soundTheme, setSoundTheme] = useState<SoundThemePreset>(() => getSoundThemePreset());
  const [themePref, setThemePref] = useState<ThemePreference>(() => getThemePreference());
  const [weeklyReminderDismissed, setWeeklyReminderDismissed] = useState(false);
  const [avatarPickerOpen, setAvatarPickerOpen] = useState(false);
  const [aetheriaProgress, setAetheriaProgress] = useState(() => loadAetheriaProgress());
  React.useEffect(() => {
    const sync = () => setAetheriaProgress(loadAetheriaProgress());
    window.addEventListener(AETHERIA_UPDATED_EVENT, sync);
    return () => window.removeEventListener(AETHERIA_UPDATED_EVENT, sync);
  }, []);
  const cosmetics = getEquippedCosmetics(aetheriaProgress);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const hasSavedProgress =
    data.habits.length > 0 ||
    data.goals.length > 0 ||
    data.missions.length > 0 ||
    data.dailyPlanTasks.length > 0 ||
    data.xpEvents.length > 0;
  const daysSinceBackup = getDaysSinceLastBackup();
  const showWeeklyBackupBanner =
    !weeklyReminderDismissed && shouldShowWeeklyBackupReminder(hasSavedProgress);
  const unlockedCount = achievementCollection.filter((a) => a.unlocked).length;

  const handleThemeChange = (next: ThemePreference) => {
    setThemePref(next);
    const effective = saveThemePreference(next);
    void configureNativeChrome(effective);
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    saveSoundEffectsEnabled(next);
    if (next) {
      playHabitCompleteChime({ force: true, preset: soundTheme });
    }
  };

  const handleSelectSoundTheme = (preset: SoundThemePreset) => {
    setSoundTheme(preset);
    saveSoundThemePreset(preset);
    playHabitCompleteChime({ force: true, preset });
  };

  const currentSummary = summarizeSnapshot(data);

  const handleToggleReminder = async () => {
    setReminderNotice('');
    if (reminderPref.enabled) {
      const next = { ...reminderPref, enabled: false };
      setReminderPref(next);
      saveDailyReminderPref(next);
      return;
    }
    if (!canUseBrowserNotifications()) {
      setReminderNotice('Reminders are not supported on this device or browser.');
      return;
    }
    try {
      const permission =
        Notification.permission === 'granted'
          ? 'granted'
          : await Notification.requestPermission();
      if (permission !== 'granted') {
        setReminderNotice('Notification permission was declined. You can enable it in browser settings.');
        return;
      }
      const next = { ...reminderPref, enabled: true };
      setReminderPref(next);
      saveDailyReminderPref(next);
      setReminderNotice('Daily reminder saved for this device while OYL is open.');
    } catch {
      setReminderNotice('Unable to enable notifications right now.');
    }
  };

  const handleReminderTimeChange = (time: string) => {
    const next = { ...reminderPref, time };
    setReminderPref(next);
    saveDailyReminderPref(next);
  };

  const selectedAreas = data.preferences.selectedLifeAreas ?? [];

  const toggleFocusArea = (key: AttributeKey) => {
    const next = selectedAreas.includes(key)
      ? selectedAreas.filter((k) => k !== key)
      : [...selectedAreas, key];
    updatePreferences({ selectedLifeAreas: next });
  };

  const handleSavePrefs = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = displayName.trim() || 'Operator';
    updatePreferences({
      displayName: cleanName,
      motto: motto.trim() || 'Own your life. Build steady progress.',
      dailyXpTarget: Math.max(25, dailyXpTarget),
      currencySymbol: currencySymbol.trim() || '$',
      avatarInitial: cleanName.slice(0, 1).toUpperCase(),
    });
    setStatusIsError(false);
    setStatusMessage('Preferences saved locally.');
    setTimeout(() => setStatusMessage(''), 2500);
  };

  const handleSaveAvatar = (next: { avatarDataUrl?: string; avatarPreset?: string }) => {
    updatePreferences({
      avatarDataUrl: next.avatarDataUrl,
      avatarPreset: next.avatarPreset,
    });
    setStatusIsError(false);
    setStatusMessage('Profile photo updated locally.');
    setTimeout(() => setStatusMessage(''), 2500);
  };

  const handleExport = async () => {
    try {
      const json = exportSnapshotJson();
      const filename = `oyl-backup-${new Date().toISOString().slice(0, 10)}.json`;
      const mode = await exportJsonBackup(json, filename);
      recordBackupExported();
      setLastBackupDate(new Date().toISOString());
      setStatusIsError(false);
      setStatusMessage(
        mode === 'shared' ? 'Backup ready to save or share.' : 'Backup file saved cleanly.'
      );
    } catch (err) {
      setStatusIsError(true);
      setStatusMessage(
        err instanceof Error ? err.message : 'Unable to export backup right now.'
      );
    }
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 10 * 1024 * 1024) {
        throw new Error('Backup file exceeds the 10 MB safety limit.');
      }
      const text = await file.text();
      const preview = previewBackupJson(text);
      setStatusIsError(false);
      setStatusMessage('');
      setRestorePreview(preview);
    } catch (err) {
      setRestorePreview(null);
      setStatusIsError(true);
      setStatusMessage(err instanceof Error ? err.message : 'Failed to validate backup.');
    } finally {
      e.target.value = '';
    }
  };

  const handleConfirmRestore = async () => {
    if (!restorePreview || isRestoring) return;
    setIsRestoring(true);
    try {
      await restoreValidatedSnapshot(restorePreview.snapshot);
      const prefs = restorePreview.snapshot.preferences;
      setDisplayName(prefs.displayName);
      setMotto(prefs.motto);
      setDailyXpTarget(prefs.dailyXpTarget);
      setCurrencySymbol(prefs.currencySymbol);
      setRestorePreview(null);
      setStatusIsError(false);
      setStatusMessage('Backup validated and restored atomically.');
    } catch (err) {
      setStatusIsError(true);
      setStatusMessage(
        err instanceof Error
          ? `Restore failed — existing data preserved: ${err.message}`
          : 'Restore failed — existing data was preserved.'
      );
    } finally {
      setIsRestoring(false);
    }
  };

  const handleReset = async () => {
    try {
      await resetAllData();
      setConfirmResetOpen(false);
      setDisplayName('Operator');
      setMotto('Own your life. Build steady progress.');
      setDailyXpTarget(150);
      setCurrencySymbol('$');
      setStatusIsError(false);
      setStatusMessage('All local data has been reset.');
    } catch (err) {
      setConfirmResetOpen(false);
      setStatusIsError(true);
      setStatusMessage(
        err instanceof Error
          ? `Reset failed — existing data preserved: ${err.message}`
          : 'Reset failed — existing data was preserved.'
      );
    }
  };

  const storageLabel =
    storageStatus === 'saved'
      ? 'Saved privately on this device'
      : storageStatus === 'saving'
        ? 'Saving locally...'
        : storageStatus === 'load_error'
          ? 'Read error — auto-saving paused for safety'
          : storageStatus === 'write_error'
            ? 'Save error — export a backup to stay safe'
            : 'Loading local storage...';

  return (
    <div className="space-y-6">
      <SectionHeader
        as="h1"
        title="Profile & Backup"
        subtitle="Preferences, theme, sound cues, and private device backups."
      />

      {statusMessage && (
        <Surface
          subtle={!statusIsError}
          className={`px-4 py-3 text-sm ${
            statusIsError
              ? 'border-[#F3C6C8] bg-[#FCEEEF] text-[#7F1D1D]'
              : 'text-[#111111]'
          }`}
        >
          {statusMessage}
        </Surface>
      )}

      {/* Compact Character Summary */}
      <Surface className="p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={() => setAvatarPickerOpen(true)}
              aria-label="Change profile photo or emblem"
              className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] focus-visible:ring-offset-2 shrink-0"
            >
              <ProfileAvatar
                name={data.preferences.displayName}
                avatarDataUrl={data.preferences.avatarDataUrl}
                avatarPreset={data.preferences.avatarPreset}
                size="lg"
                accentRing
                frameClass={cosmetics.frame.ringClass}
                editable
              />
            </button>
            <div className="min-w-0 space-y-1">
              <h2 className="text-lg font-semibold text-[#111111] truncate">
                {data.preferences.displayName}
              </h2>
              <div className="flex flex-wrap items-center gap-2">
                <LevelBadge
                  level={levelInfo.level}
                  rankTitle={cosmetics.title?.titleLabel ?? levelInfo.rankTitle}
                />
                <span className="font-mono text-xs tabular-nums text-[#6B7280]">
                  · {totalXp.toLocaleString()} XP · {streakFreeze.available} freeze
                  {streakFreeze.available === 1 ? '' : 's'}
                </span>
              </div>
              <p className="text-xs text-[#6B7280] truncate">{data.preferences.motto}</p>
            </div>
          </div>
          <div className="flex flex-col sm:items-end gap-1.5 text-xs text-[#6B7280]">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAvatarPickerOpen(true)}
            >
              <Camera className="w-3.5 h-3.5" />
              Change Photo
            </Button>
            <p className="font-medium text-[#111111]">{storageLabel}</p>
            {storageError && <p className="text-[#C92F3A]">{storageError}</p>}
            {storageStatus === 'write_error' && (
              <Button variant="outline" size="sm" onClick={() => void retrySaveToStorage()}>
                Retry Save
              </Button>
            )}
          </div>
        </div>

        {/* Screen #15 Quick-Row Overview */}
        <div className="grid sm:grid-cols-3 gap-2.5 pt-4 border-t border-[#E5E7EB]">
          <button
            type="button"
            onClick={() => {
              setTab('general');
              setTimeout(() => nameInputRef.current?.focus(), 60);
            }}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 min-h-[48px] text-left hover:border-[#D1D5DB] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <UserRoundPen className="w-4 h-4 text-[#C92F3A] shrink-0" />
              <span className="text-xs font-medium text-[#111111] truncate">Edit Profile</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#9CA3AF] shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              setTab('general');
              setTimeout(() => document.getElementById('profile-xp-target')?.focus(), 60);
            }}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 min-h-[48px] text-left hover:border-[#D1D5DB] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Target className="w-4 h-4 text-[#4338CA] shrink-0" />
              <span className="text-xs font-medium text-[#111111] truncate">Daily XP Target</span>
            </div>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#111111] shrink-0">
              {data.preferences.dailyXpTarget} XP
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setTab('general');
              setTimeout(() => document.getElementById('profile-currency')?.focus(), 60);
            }}
            className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 min-h-[48px] text-left hover:border-[#D1D5DB] transition-colors"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Coins className="w-4 h-4 text-[#B45309] shrink-0" />
              <span className="text-xs font-medium text-[#111111] truncate">Currency</span>
            </div>
            <span className="font-mono text-xs font-semibold text-[#111111] shrink-0">
              {data.preferences.currencySymbol || '$'}
            </span>
          </button>
        </div>
      </Surface>

      {/* Clean 4-tab organization */}
      <div className="overflow-x-auto pb-1 -mx-1 px-1">
        <SegmentedTabs
          ariaLabel="Profile sections"
          value={tab}
          onChange={setTab}
          items={[
            { id: 'general', label: 'General' },
            { id: 'account', label: 'Account' },
            { id: 'audio_theme', label: 'Theme' },
            { id: 'backup', label: 'Backup' },
          ]}
        />
      </div>

      {tab === 'account' && <AccountSyncPanel onNavigate={onNavigate} />}

      {tab === 'general' && (
        <div className="space-y-6">
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <Surface className="lg:col-span-7 p-6">
              <form onSubmit={handleSavePrefs} className="space-y-4">
                <p className="text-sm font-semibold text-[#111111]">Profile preferences</p>
                <div>
                  <label htmlFor="profile-name" className="block text-xs text-[#6B7280] mb-1">
                    Display name
                  </label>
                  <Input
                    ref={nameInputRef}
                    id="profile-name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="profile-motto" className="block text-xs text-[#6B7280] mb-1">
                    Personal motto
                  </label>
                  <Input
                    id="profile-motto"
                    value={motto}
                    onChange={(e) => setMotto(e.target.value)}
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="profile-xp-target" className="block text-xs text-[#6B7280] mb-1">
                      Daily XP target
                    </label>
                    <Input
                      id="profile-xp-target"
                      type="number"
                      min={25}
                      value={dailyXpTarget}
                      onChange={(e) => setDailyXpTarget(Number(e.target.value) || 150)}
                      className="font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="profile-currency" className="block text-xs text-[#6B7280] mb-1">
                      Currency symbol
                    </label>
                    <Input
                      id="profile-currency"
                      maxLength={4}
                      value={currencySymbol}
                      onChange={(e) => setCurrencySymbol(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['$', '€', '£', 'PKR', 'INR', 'JPY'].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setCurrencySymbol(preset)}
                      className={`min-h-[40px] px-3.5 text-xs font-mono rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                        currencySymbol === preset
                          ? 'border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]'
                          : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <Button type="submit" size="sm">
                  Save Preferences
                </Button>
              </form>
            </Surface>

            <Surface className="lg:col-span-5 p-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]">
                  <Award className="w-5 h-5" />
                </span>
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-semibold text-[#111111]">
                    Progress & Achievements
                  </p>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    {unlockedCount} of {achievementCollection.length} badges unlocked ·{' '}
                    {data.xpEvents.length} recorded XP events.
                  </p>
                </div>
              </div>
              {onNavigate && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => onNavigate('attributes')}
                >
                  Open Progress & History
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              )}
              <div className="pt-3 border-t border-[#E5E7EB] space-y-1">
                <p className="text-xs font-medium text-[#111111]">Feedback & support</p>
                <p className="text-xs text-[#6B7280]">
                  Spot something confusing? Share a note so OYL keeps getting better.
                </p>
                <a
                  href="https://github.com/qamarhusainsolgi-dev/evolve-os/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[42px] px-3.5 mt-1 rounded-lg border border-[#E5E7EB] bg-white text-xs font-medium text-[#111111] hover:bg-[#F3F4F6] transition-colors"
                >
                  Report a Problem
                  <ExternalLink className="w-3.5 h-3.5 text-[#6B7280]" />
                </a>
              </div>
            </Surface>
          </div>

          <section>
            <SectionHeader
              title="Selected focus areas"
              subtitle="Choose which attributes appear on your Home screen and quest suggestions."
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {ATTRIBUTE_DEFINITIONS.map((attr) => {
                const active = selectedAreas.includes(attr.key);
                return (
                  <button
                    key={attr.key}
                    type="button"
                    onClick={() => toggleFocusArea(attr.key)}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 min-h-[44px] text-xs font-medium text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                      active
                        ? 'border-[#E5484D] bg-[#FCEEEF] text-[#111111]'
                        : 'border-[#E5E7EB] bg-white text-[#6B7280] hover:text-[#111111]'
                    }`}
                  >
                    <span className="truncate">{attr.name}</span>
                    {active && <Check className="w-3.5 h-3.5 text-[#C92F3A] shrink-0" />}
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {tab === 'audio_theme' && (
        <div className="space-y-6">
          <Surface className="p-6 space-y-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#111111]">Appearance</p>
              <p className="text-xs text-[#6B7280]">
                Switch between a calm light workspace, evening dark theme, or your device setting.
              </p>
            </div>
            <div
              className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#F3F4F6] p-1 max-w-md"
              role="radiogroup"
              aria-label="Color theme"
            >
              {[
                { id: 'light' as ThemePreference, label: 'Light', Icon: Sun },
                { id: 'dark' as ThemePreference, label: 'Dark', Icon: Moon },
                { id: 'system' as ThemePreference, label: 'System', Icon: Monitor },
              ].map(({ id, label, Icon }) => {
                const selected = themePref === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => handleThemeChange(id)}
                    className={`min-h-[44px] rounded-md px-1.5 sm:px-3 flex items-center justify-center gap-1 sm:gap-2 text-[11px] sm:text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                      selected
                        ? 'bg-white text-[#111111] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#111111]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </Surface>

          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <Surface className="lg:col-span-6 p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      soundEnabled
                        ? 'bg-[#FCEEEF] text-[#C92F3A]'
                        : 'bg-[#F3F4F6] text-[#111111]'
                    }`}
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <p className="text-sm font-semibold text-[#111111]">Sound effects</p>
                    <p className="text-xs text-[#6B7280] leading-relaxed">
                      Subtle chime when completing a habit and a rising chord on level ups. Played
                      offline on this device.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={soundEnabled}
                  aria-label="Toggle sound effects"
                  onClick={handleToggleSound}
                  className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border transition-colors before:content-[''] before:absolute before:-inset-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] focus-visible:ring-offset-2 ${
                    soundEnabled
                      ? 'border-[#E5484D] bg-[#E5484D]'
                      : 'border-[#D1D5DB] bg-[#E5E7EB]'
                  }`}
                >
                  <span
                    className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                      soundEnabled ? 'translate-x-6' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
              <div className="space-y-2.5 pt-3 border-t border-[#E5E7EB]">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-medium text-[#111111]">Audio theme</p>
                  <button
                    type="button"
                    onClick={() => playHabitCompleteChime({ force: true, preset: soundTheme })}
                    className="min-h-[36px] px-1 text-xs font-medium text-[#C92F3A] hover:underline whitespace-nowrap"
                  >
                    Preview sound
                  </button>
                </div>
                <div
                  className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#F3F4F6] p-1"
                  role="radiogroup"
                  aria-label="Audio theme preset"
                >
                  {SOUND_THEME_OPTIONS.map((option) => {
                    const selected = soundTheme === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => handleSelectSoundTheme(option.id)}
                        className={`min-h-[42px] rounded-md px-1.5 sm:px-2 text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                          selected
                            ? 'bg-white text-[#C92F3A] shadow-sm'
                            : 'text-[#4B5563] hover:text-[#111111]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <p className="text-xs text-[#6B7280]">
                  {SOUND_THEME_OPTIONS.find((opt) => opt.id === soundTheme)?.description}
                  {' · '}
                  {soundEnabled ? 'Sound cues are on.' : 'Muted until toggled on.'}
                </p>
              </div>
            </Surface>

            <Surface className="lg:col-span-6 p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F3F4F6] text-[#111111]">
                  <Bell className="w-4 h-4" />
                </span>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-[#111111]">Daily check-in reminder</p>
                  <p className="text-xs text-[#6B7280] leading-relaxed">
                    Optional gentle ping on this device—works while OYL is open in a browser that
                    allows notifications.
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="button"
                  variant={reminderPref.enabled ? 'outline' : 'secondary'}
                  size="sm"
                  onClick={() => void handleToggleReminder()}
                >
                  {reminderPref.enabled ? 'Turn Off Reminder' : 'Enable Reminder'}
                </Button>
                <div className="flex items-center gap-2">
                  <label htmlFor="daily-reminder-time" className="text-xs text-[#6B7280]">
                    Time
                  </label>
                  <Input
                    id="daily-reminder-time"
                    type="time"
                    value={reminderPref.time}
                    onChange={(e) => handleReminderTimeChange(e.target.value)}
                    className="w-32 min-h-[42px] text-xs font-mono tabular-nums"
                  />
                </div>
              </div>
              {reminderNotice && <p className="text-xs text-[#6B7280]">{reminderNotice}</p>}
            </Surface>
          </div>
        </div>
      )}

      {tab === 'backup' && (
        <div className="space-y-6">
          {showWeeklyBackupBanner && (
            <Surface
              subtle
              className="px-5 py-4 flex flex-wrap items-center justify-between gap-4 border-[#F3C6C8] bg-[#FCEEEF]/45"
            >
              <div className="flex items-start gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#C92F3A] border border-[#F3C6C8]">
                  <Download className="w-4 h-4" />
                </span>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-semibold text-[#111111]">Weekly backup check-in</p>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {daysSinceBackup === null
                      ? 'You have not exported a backup yet. Save a local JSON copy so your progress stays protected.'
                      : `It has been ${daysSinceBackup} ${daysSinceBackup === 1 ? 'day' : 'days'} since your last backup. Export a fresh local copy anytime.`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="primary" size="sm" onClick={() => void handleExport()}>
                  <Download className="w-3.5 h-3.5" />
                  Export Backup
                </Button>
                <button
                  type="button"
                  aria-label="Dismiss weekly backup reminder"
                  onClick={() => {
                    dismissWeeklyBackupReminder();
                    setWeeklyReminderDismissed(true);
                  }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#6B7280] hover:bg-white/80 hover:text-[#111111] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </Surface>
          )}

          {/* Screen #16 Centered Backup Hero Card */}
          <Surface className="p-6 sm:p-8 flex flex-col items-center text-center space-y-5">
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#FCEEEF] text-[#E5484D] shadow-[0_12px_32px_rgba(229,72,77,0.18)]">
              <CloudUpload className="w-11 h-11" />
            </div>

            <div className="space-y-1.5 max-w-md">
              <h2 className="text-xl font-semibold text-[#111111]">Backup Your Progress</h2>
              <p className="text-sm text-[#6B7280] leading-relaxed">
                Keep your data safe privately on this device. Export a JSON snapshot anytime and
                preview restores before replacing records.
              </p>
              {lastBackupDate && (
                <p className="text-xs font-mono tabular-nums text-[#6B7280] pt-1">
                  Last backup: {lastBackupDate.slice(0, 10)}
                </p>
              )}
            </div>

            <ul className="w-full max-w-sm space-y-2 text-left text-sm text-[#111111]">
              <li className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCEEEF] text-[#C92F3A]">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>Export data to a local JSON file</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCEEEF] text-[#C92F3A]">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>Restore from backup with atomic preview</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCEEEF] text-[#C92F3A]">
                  <Check className="w-3.5 h-3.5" />
                </span>
                <span>Includes profile photo, XP history & streaks</span>
              </li>
            </ul>

            <div className="w-full max-w-sm space-y-2.5 pt-1">
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => void handleExport()}
              >
                <Download className="w-4 h-4" />
                Create Backup
              </Button>
              <Button
                variant="outline"
                size="md"
                className="w-full"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-4 h-4" />
                Restore from Backup
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>

            <div className="w-full max-w-sm pt-4 border-t border-[#E5E7EB]">
              <Button
                variant="danger"
                size="sm"
                className="w-full"
                onClick={() => setConfirmResetOpen(true)}
              >
                Reset All Local Data
              </Button>
            </div>
          </Surface>
        </div>
      )}

      <Modal
        open={Boolean(restorePreview)}
        onClose={() => {
          if (!isRestoring) setRestorePreview(null);
        }}
        title="Preview backup restore"
      >
        {restorePreview && (
          <div className="space-y-4">
            <p className="text-sm text-[#4B5563] leading-relaxed">
              This backup passed full validation. Restoring will{' '}
              <span className="font-semibold text-[#111111]">replace all current local data</span>{' '}
              inside one atomic IndexedDB transaction. Export your current backup first if you want
              to keep it.
            </p>

            <div className="rounded-lg border border-[#E5E7EB] overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-[#FAFAFA] border-b border-[#E5E7EB] text-[#6B7280]">
                  <tr>
                    <th className="px-3 py-2.5 text-left font-medium">Data</th>
                    <th className="px-3 py-2.5 text-right font-medium">Current</th>
                    <th className="px-3 py-2.5 text-right font-medium">Backup</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] font-mono tabular-nums text-[#111111]">
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Total XP</td>
                    <td className="px-3 py-2.5 text-right">{currentSummary.totalXp.toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-right font-semibold">
                      {restorePreview.summary.totalXp.toLocaleString()}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">XP events</td>
                    <td className="px-3 py-2.5 text-right">{currentSummary.xpEventsCount}</td>
                    <td className="px-3 py-2.5 text-right">{restorePreview.summary.xpEventsCount}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Goals</td>
                    <td className="px-3 py-2.5 text-right">{currentSummary.goalsCount}</td>
                    <td className="px-3 py-2.5 text-right">{restorePreview.summary.goalsCount}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Habits / logs</td>
                    <td className="px-3 py-2.5 text-right">
                      {currentSummary.habitsCount} / {currentSummary.habitLogsCount}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {restorePreview.summary.habitsCount} / {restorePreview.summary.habitLogsCount}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Streak Freezes (ready / used)</td>
                    <td className="px-3 py-2.5 text-right">
                      {currentSummary.streakFreezeAvailable} / {currentSummary.streakFreezeFrozenCount}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {restorePreview.summary.streakFreezeAvailable} /{' '}
                      {restorePreview.summary.streakFreezeFrozenCount}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Quests / tasks</td>
                    <td className="px-3 py-2.5 text-right">
                      {currentSummary.missionsCount} / {currentSummary.tasksCount}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {restorePreview.summary.missionsCount} / {restorePreview.summary.tasksCount}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Study / workouts</td>
                    <td className="px-3 py-2.5 text-right">
                      {currentSummary.studySessionsCount} / {currentSummary.workoutsCount}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {restorePreview.summary.studySessionsCount} / {restorePreview.summary.workoutsCount}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Skills / notes</td>
                    <td className="px-3 py-2.5 text-right">
                      {currentSummary.skillsCount} / {currentSummary.journalEntriesCount}
                    </td>
                    <td className="px-3 py-2.5 text-right">
                      {restorePreview.summary.skillsCount} / {restorePreview.summary.journalEntriesCount}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2.5 font-sans text-[#4B5563]">Finance entries</td>
                    <td className="px-3 py-2.5 text-right">{currentSummary.financeEntriesCount}</td>
                    <td className="px-3 py-2.5 text-right">{restorePreview.summary.financeEntriesCount}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="text-[11px] font-mono text-[#6B7280]">
              Schema v{restorePreview.summary.version} · Profile:{' '}
              {restorePreview.summary.displayName} · Exported{' '}
              {restorePreview.summary.exportedAt.slice(0, 10)}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                disabled={isRestoring}
                onClick={() => setRestorePreview(null)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                disabled={isRestoring}
                onClick={() => void handleConfirmRestore()}
              >
                {isRestoring ? 'Restoring...' : 'Confirm Restore'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <AvatarPickerModal
        open={avatarPickerOpen}
        onClose={() => setAvatarPickerOpen(false)}
        displayName={data.preferences.displayName}
        avatarDataUrl={data.preferences.avatarDataUrl}
        avatarPreset={data.preferences.avatarPreset}
        onChange={handleSaveAvatar}
      />

      <ConfirmationDialog
        open={confirmResetOpen}
        title="Confirm data reset"
        message="This will permanently erase all habits, goals, quests, XP history, attributes, Streak Freezes, and module logs from this device. Export a JSON backup first if you want to keep a copy."
        confirmLabel="Confirm Reset"
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={() => void handleReset()}
      />
    </div>
  );
};
