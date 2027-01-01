import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  CloudOff,
  GitMerge,
  LogIn,
  LogOut,
  MailCheck,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { Button, Input, Modal, Surface } from './UI';
import { useEvolve } from '../context/EvolveContext';
import { useOnline } from '../context/OnlineContext';
import { ROLE_LABEL } from '../engine/eligibilityEngine';
import type { NavSection } from '../types/evolve';

type AuthMode = 'signin' | 'signup' | 'forgot';

export const AccountSyncPanel: React.FC<{
  onNavigate?: (section: NavSection) => void;
}> = ({ onNavigate }) => {
  const { data, totalXp, levelInfo } = useEvolve();
  const {
    configured,
    isOnline,
    connection,
    user,
    profile,
    role,
    isStaff,
    syncState,
    syncMessage,
    lastSyncedAt,
    conflict,
    eligibility,
    checkFeature,
    signIn,
    signUp,
    signOut,
    resetPassword,
    resendVerification,
    updateOnlineProfile,
    syncNow,
    pushLocalToCloud,
    pullCloudToLocal,
    mergeLocalAndCloud,
    dismissConflict,
    recheckConnection,
  } = useOnline();

  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState(data.preferences.displayName);
  const [usernameDraft, setUsernameDraft] = useState(profile?.username ?? '');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const authFlag = checkFeature('auth');

  React.useEffect(() => {
    setUsernameDraft(profile?.username ?? '');
  }, [profile?.username]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    try {
      if (mode === 'signin') {
        const res = await signIn(email, password);
        setFeedback({ ok: res.ok, text: res.message });
      } else if (mode === 'signup') {
        const res = await signUp(email, password, displayName);
        setFeedback({ ok: res.ok, text: res.message });
      } else {
        const res = await resetPassword(email);
        setFeedback({ ok: res.ok, text: res.message });
      }
    } finally {
      setBusy(false);
    }
  };

  const handleSaveUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setFeedback(null);
    try {
      const res = await updateOnlineProfile({ username: usernameDraft || null });
      setFeedback({ ok: res.ok, text: res.message });
    } finally {
      setBusy(false);
    }
  };

  const syncBadgeColor =
    syncState === 'synced'
      ? 'bg-[#ECFDF5] text-[#047857]'
      : syncState === 'conflict'
        ? 'bg-[#FFFBEB] text-[#B45309]'
        : syncState === 'error'
          ? 'bg-[#FCEEEF] text-[#C92F3A]'
          : 'bg-[#F3F4F6] text-[#374151]';

  const syncLabel =
    syncState === 'synced'
      ? 'Synced'
      : syncState === 'syncing'
        ? 'Syncing...'
        : syncState === 'conflict'
          ? 'Conflict'
          : syncState === 'offline'
            ? 'Offline'
            : syncState === 'guest'
              ? 'Guest (Local)'
              : syncState === 'error'
                ? 'Sync Error'
                : syncState === 'unconfigured'
                  ? 'Local Only'
                  : 'Ready';

  return (
    <div className="space-y-5">
      {/* Live Connection Status */}
      <Surface className="p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                connection.schemaReady
                  ? 'bg-[#ECFDF5] text-[#047857]'
                  : 'bg-[#F3F4F6] text-[#4B5563]'
              }`}
            >
              {isOnline && configured ? (
                <Cloud className="w-5 h-5" />
              ) : (
                <CloudOff className="w-5 h-5" />
              )}
            </span>
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-[#111111]">Supabase Cloud Sync</p>
                <span className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${syncBadgeColor}`}>
                  {syncLabel}
                </span>
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed">{connection.message}</p>
            </div>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => void recheckConnection()}
            className="shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Check
          </Button>
        </div>
        {lastSyncedAt && (
          <p className="text-[11px] font-mono text-[#6B7280]">
            Last synced: {new Date(lastSyncedAt).toLocaleString()}
          </p>
        )}
        {syncMessage && (
          <p className="text-xs text-[#374151]" role="status">
            {syncMessage}
          </p>
        )}
      </Surface>

      {feedback && (
        <Surface
          className={`px-4 py-3 text-xs font-medium ${
            feedback.ok
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46]'
              : 'border-[#F3C6C8] bg-[#FCEEEF] text-[#7F1D1D]'
          }`}
        >
          {feedback.text}
        </Surface>
      )}

      {/* Signed-in Account Card */}
      {user ? (
        <div className="space-y-4">
          <Surface className="p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold text-[#111111] truncate">
                    {profile?.display_name ?? data.preferences.displayName}
                  </p>
                  <span className="rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[11px] font-medium text-[#374151]">
                    {ROLE_LABEL[role]}
                  </span>
                  {user.email_confirmed_at ? (
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-medium text-[#047857]">
                      <CheckCircle2 className="w-3 h-3" />
                      Verified
                    </span>
                  ) : (
                    <span className="rounded-md bg-[#FFFBEB] px-2 py-0.5 text-[11px] font-medium text-[#B45309]">
                      Unverified Email
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#6B7280] break-all">{user.email}</p>
                <p className="text-[11px] font-mono text-[#6B7280]">
                  Lv. {levelInfo.level} · {totalXp.toLocaleString()} XP · Aetheria Tier{' '}
                  {eligibility.effectiveTier} ({eligibility.tierLabel})
                </p>
                <p className="text-[11px] text-[#6B7280]">
                  Joined: {(profile?.created_at ?? user.created_at ?? '').slice(0, 10) || '—'}
                </p>
              </div>
              <Button variant="outline" size="sm" onClick={() => void signOut()}>
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </Button>
            </div>

            {!user.email_confirmed_at && user.email && (
              <div className="pt-2 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#6B7280]">
                  Verify your email to unlock Established Member eligibility requirements.
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={async () => {
                    const res = await resendVerification(user.email!);
                    setFeedback({ ok: res.ok, text: res.message });
                  }}
                >
                  <MailCheck className="w-3.5 h-3.5" />
                  Resend Email
                </Button>
              </div>
            )}

            <form onSubmit={handleSaveUsername} className="pt-3 border-t border-[#E5E7EB] space-y-2.5">
              <label htmlFor="oyl-username" className="block text-xs font-medium text-[#111111]">
                Public username (optional)
              </label>
              <div className="flex flex-col sm:flex-row gap-2">
                <Input
                  id="oyl-username"
                  placeholder="e.g. qamer_builds"
                  value={usernameDraft}
                  onChange={(e) => setUsernameDraft(e.target.value)}
                />
                <Button type="submit" size="sm" variant="outline" disabled={busy} className="shrink-0">
                  Save
                </Button>
              </div>
            </form>
          </Surface>

          {/* Sync Actions */}
          <Surface className="p-5 space-y-3">
            <p className="text-sm font-semibold text-[#111111]">Cloud Backup & Sync</p>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              OYL saves every habit and goal locally first in IndexedDB so it works instantly offline.
              Sync anytime to back up or move progress across devices—conflicts always ask before
              replacing data.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <Button
                size="sm"
                onClick={() => void syncNow()}
                disabled={syncState === 'syncing' || !isOnline}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${syncState === 'syncing' ? 'animate-spin' : ''}`} />
                Sync Now
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  const res = await pushLocalToCloud();
                  setFeedback({ ok: res.ok, text: res.message });
                }}
                disabled={syncState === 'syncing' || !isOnline}
              >
                Push Local
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={async () => {
                  const res = await pullCloudToLocal();
                  setFeedback({ ok: res.ok, text: res.message });
                }}
                disabled={syncState === 'syncing' || !isOnline}
              >
                Pull Cloud
              </Button>
            </div>
          </Surface>

          {/* Admin Panel Entry (security enforced server-side via RLS!) */}
          {isStaff && onNavigate && (
            <Surface className="p-5 flex flex-wrap items-center justify-between gap-3 border-[#F3C6C8] bg-[#FCEEEF]/35">
              <div className="flex items-start gap-3 min-w-0">
                <ShieldCheck className="w-5 h-5 text-[#C92F3A] shrink-0 mt-0.5" />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-semibold text-[#111111]">
                    Administrator Console
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    Manage users, roles, Aetheria News, eligibility thresholds, feature flags, and
                    audit logs. Permissions are verified server-side.
                  </p>
                </div>
              </div>
              <Button size="sm" onClick={() => onNavigate('admin')}>
                Open Admin
              </Button>
            </Surface>
          )}
        </div>
      ) : (
        /* Guest / Sign In / Register */
        <Surface className="p-5 space-y-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#111111]">Guest Mode Active (Offline-First)</p>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Your habits, goals, streaks, and notes stay privately on this device. Sign in or create
              an account anytime to migrate your local data safely to Supabase cloud backup.
            </p>
          </div>

          {!authFlag.available ? (
            <div className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] p-3 text-xs text-[#6B7280]">
              {authFlag.reason}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-[#F3F4F6] p-1">
                {(
                  [
                    { id: 'signin', label: 'Sign In' },
                    { id: 'signup', label: 'Create' },
                    { id: 'forgot', label: 'Reset' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setMode(item.id);
                      setFeedback(null);
                    }}
                    className={`min-h-[40px] rounded-md text-xs font-medium transition-colors ${
                      mode === item.id
                        ? 'bg-white text-[#111111] shadow-sm'
                        : 'text-[#4B5563] hover:text-[#111111]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-3">
                {mode === 'signup' && (
                  <div>
                    <label htmlFor="auth-display" className="block text-xs text-[#6B7280] mb-1">
                      Display name
                    </label>
                    <Input
                      id="auth-display"
                      required
                      maxLength={80}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Your name"
                    />
                  </div>
                )}
                <div>
                  <label htmlFor="auth-email" className="block text-xs text-[#6B7280] mb-1">
                    Email address
                  </label>
                  <Input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </div>
                {mode !== 'forgot' && (
                  <div>
                    <label htmlFor="auth-password" className="block text-xs text-[#6B7280] mb-1">
                      Password {mode === 'signup' ? '(min 8 characters)' : ''}
                    </label>
                    <Input
                      id="auth-password"
                      type="password"
                      required
                      minLength={mode === 'signup' ? 8 : 1}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                    />
                  </div>
                )}
                <Button type="submit" className="w-full" disabled={busy || !configured}>
                  {mode === 'signin' ? (
                    <>
                      <LogIn className="w-4 h-4" />
                      Sign In
                    </>
                  ) : mode === 'signup' ? (
                    <>
                      <UserPlus className="w-4 h-4" />
                      Create Account
                    </>
                  ) : (
                    'Send Password Reset Link'
                  )}
                </Button>
              </form>
            </>
          )}
        </Surface>
      )}

      {/* Conflict Resolution Modal (NEVER silently overwrites local data) */}
      <Modal
        open={Boolean(conflict)}
        onClose={dismissConflict}
        title="Resolve sync conflict"
      >
        {conflict && (
          <div className="space-y-4">
            <div className="flex items-start gap-2.5 rounded-lg border border-[#FDE68A] bg-[#FFFBEB] p-3 text-xs text-[#92400E]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Both this device and your cloud backup have changes. Choose how to reconcile them—no
                data is overwritten until you pick an option.
              </p>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] overflow-hidden">
              <table className="w-full text-xs">
                <thead className="bg-[#FAFAFA] border-b border-[#E5E7EB] text-[#6B7280]">
                  <tr>
                    <th className="px-3 py-2 text-left font-medium">Item</th>
                    <th className="px-3 py-2 text-right font-medium">This device</th>
                    <th className="px-3 py-2 text-right font-medium">Cloud v{conflict.cloudSummary.syncVersion}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E7EB] font-mono tabular-nums text-[#111111]">
                  <tr>
                    <td className="px-3 py-2 font-sans text-[#4B5563]">XP</td>
                    <td className="px-3 py-2 text-right">{conflict.localSummary.xp.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right">{conflict.cloudSummary.xp.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-sans text-[#4B5563]">Habits</td>
                    <td className="px-3 py-2 text-right">{conflict.localSummary.habitsCount}</td>
                    <td className="px-3 py-2 text-right">{conflict.cloudSummary.habitsCount}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-sans text-[#4B5563]">Goals</td>
                    <td className="px-3 py-2 text-right">{conflict.localSummary.goalsCount}</td>
                    <td className="px-3 py-2 text-right">{conflict.cloudSummary.goalsCount}</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2 font-sans text-[#4B5563]">Tasks</td>
                    <td className="px-3 py-2 text-right">{conflict.localSummary.tasksCount}</td>
                    <td className="px-3 py-2 text-right">{conflict.cloudSummary.tasksCount}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="space-y-2">
              <Button
                className="w-full"
                onClick={async () => {
                  const res = await mergeLocalAndCloud();
                  setFeedback({ ok: res.ok, text: res.message });
                }}
              >
                <GitMerge className="w-4 h-4" />
                Merge Safely (Recommended)
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={async () => {
                    const res = await pushLocalToCloud();
                    setFeedback({ ok: res.ok, text: res.message });
                  }}
                >
                  Keep Local
                </Button>
                <Button
                  variant="outline"
                  onClick={async () => {
                    const res = await pullCloudToLocal();
                    setFeedback({ ok: res.ok, text: res.message });
                  }}
                >
                  Keep Cloud
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
