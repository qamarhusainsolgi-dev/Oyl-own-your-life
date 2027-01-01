import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Camera,
  Check,
  Crown,
  Loader2,
  Menu,
  Plus,
  X,
} from 'lucide-react';
import { Button, IconButton, Input, Modal, ProgressBar, Select, Surface } from './UI';
import { OylCompactLogo, OylLogoMark } from './OylBrand';
import { PresetGlyph } from './AvatarPickerModal';
import { getAvatarPreset } from '../utils/avatar';
import type { NavSection } from '../types/evolve';
import { MOBILE_PRIMARY_TABS, NAV_META } from '../data/navConfig';

export const ProfileAvatar: React.FC<{
  name: string;
  avatarDataUrl?: string;
  avatarPreset?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  accentRing?: boolean;
  frameClass?: string;
  editable?: boolean;
  className?: string;
}> = ({
  name,
  avatarDataUrl,
  avatarPreset,
  size = 'md',
  accentRing = false,
  frameClass,
  editable = false,
  className = '',
}) => {
  const [imgError, setImgError] = React.useState(false);

  React.useEffect(() => {
    setImgError(false);
  }, [avatarDataUrl]);

  const initial = (name.trim() || 'O').slice(0, 1).toUpperCase();
  const preset = getAvatarPreset(avatarPreset);
  const showImage = Boolean(avatarDataUrl) && !imgError;

  const dims =
    size === 'xl'
      ? 'h-20 w-20 text-2xl'
      : size === 'lg'
        ? 'h-14 w-14 text-lg'
        : size === 'sm'
          ? 'h-9 w-9 text-sm'
          : 'h-11 w-11 text-base';
  const iconSize = size === 'xl' ? 'w-9 h-9' : size === 'lg' ? 'w-6 h-6' : 'w-4 h-4';
  const badgeDims = size === 'xl' ? 'h-7 w-7' : 'h-6 w-6';
  const ringStyles = accentRing
    ? frameClass || 'ring-2 ring-[#E53E4D] ring-offset-2 ring-offset-white'
    : '';

  return (
    <span className={`relative inline-flex shrink-0 select-none ${className}`}>
      {showImage ? (
        <img
          src={avatarDataUrl}
          alt={name ? `${name}'s avatar` : 'Profile avatar'}
          onError={() => setImgError(true)}
          className={`rounded-full object-cover ${ringStyles} ${dims}`}
        />
      ) : preset ? (
        <span
          className={`inline-flex items-center justify-center rounded-full ${preset.bgClass} ${ringStyles} ${dims}`}
          aria-hidden="true"
        >
          <PresetGlyph glyph={preset.glyph} color={preset.accentColor} className={iconSize} />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-full bg-[#111111] text-white font-semibold ${ringStyles} ${dims}`}
          aria-hidden="true"
        >
          {initial}
        </span>
      )}
      {editable && (
        <span
          aria-hidden="true"
          className={`absolute -bottom-0.5 -right-0.5 flex ${badgeDims} items-center justify-center rounded-full border-2 border-white bg-[#111111] text-white shadow-sm`}
        >
          <Camera className="w-3 h-3" />
        </span>
      )}
    </span>
  );
};

export const AppHeader: React.FC<{
  currentSection: NavSection;
  sectionTitle: string;
  displayName: string;
  avatarDataUrl?: string;
  avatarPreset?: string;
  avatarFrameClass?: string;
  showBack?: boolean;
  onBack?: () => void;
  onHome: () => void;
  onOpenProfile: () => void;
  onOpenMenu: () => void;
}> = ({
  currentSection,
  sectionTitle,
  displayName,
  avatarDataUrl,
  avatarPreset,
  avatarFrameClass,
  showBack = false,
  onBack,
  onHome,
  onOpenProfile,
  onOpenMenu,
}) => (
  <header className="sticky top-0 z-30 border-b border-[#E5E7EB] oyl-chrome pt-safe px-safe">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2.5 min-w-0">
        {showBack && onBack ? (
          <IconButton
            onClick={onBack}
            aria-label="Go back"
            className="lg:hidden -ml-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </IconButton>
        ) : (
          <button
            type="button"
            onClick={onHome}
            className="lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] rounded-lg"
            aria-label="OYL Home"
          >
            <OylCompactLogo />
          </button>
        )}

        {showBack && (
          <span className="lg:hidden text-sm font-semibold text-[#111111] truncate">
            {sectionTitle}
          </span>
        )}

        <div className="hidden lg:flex items-center gap-2 text-sm text-[#6B7280] whitespace-nowrap">
          <button
            type="button"
            onClick={onHome}
            className="hover:text-[#111111] transition-colors rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
          >
            OYL
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-medium text-[#111111]" aria-current="location">
            {currentSection === 'dashboard' ? 'Home' : sectionTitle}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenProfile}
          aria-label="Open profile and backup"
          className="flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D]"
        >
          <ProfileAvatar
            name={displayName}
            avatarDataUrl={avatarDataUrl}
            avatarPreset={avatarPreset}
            accentRing={Boolean(avatarFrameClass)}
            frameClass={avatarFrameClass}
            size="sm"
          />
        </button>
        <IconButton
          onClick={onOpenMenu}
          aria-label="Open all modules menu"
          className="lg:hidden border border-[#E5E7EB] bg-white"
        >
          <Menu className="w-4 h-4" />
        </IconButton>
      </div>
    </div>
  </header>
);

export const BottomNavigation: React.FC<{
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
}> = ({ activeSection, onNavigate }) => (
  <nav
    aria-label="Primary mobile navigation"
    className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[#E5E7EB] oyl-chrome pb-safe px-safe"
  >
    <div className="grid grid-cols-5">
      {MOBILE_PRIMARY_TABS.map((id) => {
        const { shortLabel, Icon } = NAV_META[id];
        const active = activeSection === id;
        return (
          <button
            key={id}
            type="button"
            aria-current={active ? 'page' : undefined}
            onClick={() => onNavigate(id)}
            className={`relative flex flex-col items-center justify-center gap-1 py-2 min-h-[58px] select-none touch-manipulation transition-all active:scale-[0.94] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E53E4D] ${
              active ? 'text-[#E53E4D]' : 'text-[#686B7B] hover:text-[#12131A]'
            }`}
          >
            {active && (
              <span
                className="absolute top-0 inset-x-4 h-[2.5px] rounded-b-full bg-[#E53E4D]"
                aria-hidden="true"
              />
            )}
            <span
              className={`flex h-7 w-10 items-center justify-center rounded-full transition-colors ${
                active ? 'bg-[#FDECEF]' : ''
              }`}
            >
              <Icon className="w-5 h-5" />
            </span>
            <span className="text-[11px] font-semibold whitespace-nowrap leading-none">
              {shortLabel}
            </span>
          </button>
        );
      })}
    </div>
  </nav>
);

export const LevelBadge: React.FC<{
  level: number;
  rankTitle?: string;
  compact?: boolean;
  pulseKey?: number;
}> = ({ level, rankTitle, compact = false, pulseKey = 0 }) => {
  const pulseClass =
    pulseKey > 0
      ? pulseKey % 2 === 0
        ? 'oyl-celebrate-badge-a'
        : 'oyl-celebrate-badge-b'
      : '';
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-[#C92F3A] whitespace-nowrap px-1.5 py-0.5 -mx-1.5 ${pulseClass}`}
    >
      <Award className="w-3.5 h-3.5 shrink-0" />
      <span>Lv. {level}</span>
      {!compact && rankTitle && (
        <span className="font-sans font-normal text-[#6B7280]">· {rankTitle}</span>
      )}
    </span>
  );
};

export const XPProgressBar: React.FC<{
  current: number;
  max: number;
  label?: string;
  sublabel?: string;
  heightClass?: string;
}> = ({ current, max, label, sublabel, heightClass = 'h-2' }) => (
  <div className="space-y-1.5">
    {(label || sublabel) && (
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-medium text-[#111111] truncate">{label}</span>
        <span className="font-mono tabular-nums text-[#6B7280] shrink-0">{sublabel}</span>
      </div>
    )}
    <ProgressBar value={current} max={Math.max(1, max)} heightClass={heightClass} />
  </div>
);

export const ProgressRing: React.FC<{
  percent: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
  sublabel?: string;
  accentColor?: string;
  trackColor?: string;
}> = ({
  percent,
  size = 88,
  strokeWidth = 8,
  label,
  sublabel,
  accentColor = '#E5484D',
  trackColor = '#F3F4F6',
}) => {
  const clamped = Math.min(100, Math.max(0, Math.round(percent)));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${clamped}% progress`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={accentColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-[stroke-dashoffset] duration-200"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
        <span className="font-mono text-base font-semibold tabular-nums text-[#111111]">
          {label ?? `${clamped}%`}
        </span>
        {sublabel && <span className="text-[11px] text-[#6B7280] mt-0.5">{sublabel}</span>}
      </div>
    </div>
  );
};

export const ProgressCard: React.FC<{
  title: string;
  valueLabel: string;
  subtitle?: string;
  percent: number;
  ringSublabel?: string;
}> = ({ title, valueLabel, subtitle, percent, ringSublabel }) => (
  <Surface className="p-5 sm:p-6 flex items-center justify-between gap-4">
    <div className="space-y-1 min-w-0">
      <p className="text-xs font-medium text-[#6B7280]">{title}</p>
      <p className="text-2xl sm:text-3xl font-mono font-semibold tabular-nums text-[#111111]">
        {valueLabel}
      </p>
      {subtitle && <p className="text-xs text-[#6B7280] leading-relaxed">{subtitle}</p>}
    </div>
    <ProgressRing percent={percent} size={84} strokeWidth={8} sublabel={ringSublabel} />
  </Surface>
);

export const StatCard: React.FC<{
  label: string;
  value: string | number;
  unit?: string;
  detail?: string;
  pulseKey?: number;
  onClick?: () => void;
}> = ({ label, value, unit, detail, pulseKey = 0, onClick }) => {
  const pulseClass =
    pulseKey > 0
      ? pulseKey % 2 === 0
        ? 'oyl-celebrate-card-a'
        : 'oyl-celebrate-card-b'
      : '';
  return (
    <Surface onClick={onClick} className={`p-4 space-y-1 min-w-0 ${pulseClass}`}>
      <p className="text-xs text-[#6B7280] truncate">{label}</p>
      <p className="text-xl sm:text-2xl font-mono font-semibold tabular-nums text-[#111111] truncate">
        {value}
        {unit ? (
          <span className="text-xs font-sans font-normal text-[#6B7280] ml-1">{unit}</span>
        ) : null}
      </p>
      {detail && <p className="text-xs text-[#6B7280] truncate">{detail}</p>}
    </Surface>
  );
};

export const GoalCard: React.FC<{
  title: string;
  description?: string;
  category: string;
  horizonLabel: string;
  statusLabel: string;
  targetDate?: string;
  progress: number;
  children?: React.ReactNode;
}> = ({ title, description, category, horizonLabel, statusLabel, targetDate, progress, children }) => (
  <Surface className="p-5 space-y-3.5">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-1">
        <p className="text-xs text-[#6B7280]">
          {category} · {horizonLabel} · {statusLabel}
          {targetDate ? ` · Due ${targetDate}` : ''}
        </p>
        <h3 className="text-base font-semibold text-[#111111] truncate">{title}</h3>
        {description && <p className="text-sm text-[#374151] leading-relaxed">{description}</p>}
      </div>
      <span className="font-mono text-sm font-semibold tabular-nums text-[#111111] shrink-0">
        {progress}%
      </span>
    </div>
    <ProgressBar value={progress} max={100} heightClass="h-2" />
    {children}
  </Surface>
);

export const HabitCard: React.FC<{
  title: string;
  subtitle: string;
  xpReward: number;
  completedToday: boolean;
  skippedToday?: boolean;
  onToggle: () => void;
  footer?: React.ReactNode;
  actions?: React.ReactNode;
}> = ({ title, subtitle, xpReward, completedToday, skippedToday, onToggle, footer, actions }) => (
  <Surface className="p-4 sm:p-5 space-y-3.5">
    <div className="flex items-start justify-between gap-3">
      <button
        type="button"
        onClick={onToggle}
        className="flex items-start gap-3 text-left min-w-0 flex-1 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] rounded-lg"
      >
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
            completedToday
              ? 'bg-[#E5484D] border-[#E5484D] text-white'
              : skippedToday
                ? 'border-dashed border-[#9CA3AF] bg-[#F3F4F6] text-[#6B7280]'
                : 'border-[#D1D5DB] bg-white'
          }`}
        >
          {completedToday ? (
            <Check className="w-3.5 h-3.5" />
          ) : skippedToday ? (
            <span className="text-[11px] leading-none">—</span>
          ) : null}
        </span>
        <div className="min-w-0">
          <p
            className={`text-sm sm:text-base font-semibold truncate ${
              completedToday ? 'text-[#6B7280] line-through' : 'text-[#111111]'
            }`}
          >
            {title}
          </p>
          <p className="text-xs text-[#6B7280] mt-0.5">
            {subtitle} · +{xpReward} XP
          </p>
        </div>
      </button>
      {actions && <div className="flex items-center gap-1 shrink-0">{actions}</div>}
    </div>
    {footer}
  </Surface>
);

export const QuestCard: React.FC<{
  title: string;
  description?: string;
  meta: string;
  xpReward: number;
  completed?: boolean;
  featured?: boolean;
  primaryAction?: React.ReactNode;
  secondaryActions?: React.ReactNode;
}> = ({
  title,
  description,
  meta,
  xpReward,
  completed = false,
  featured = false,
  primaryAction,
  secondaryActions,
}) => (
  <Surface
    className={`p-4 sm:p-5 space-y-3 ${
      featured && !completed ? 'border-[#F3C6C8] bg-[#FCEEEF]/45' : ''
    }`}
  >
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-1">
        <p className="text-xs text-[#6B7280] capitalize">{meta}</p>
        <h3
          className={`text-sm sm:text-base font-semibold ${
            completed ? 'line-through text-[#6B7280]' : 'text-[#111111]'
          }`}
        >
          {title}
        </h3>
        {description && <p className="text-xs text-[#374151] leading-relaxed">{description}</p>}
      </div>
      <span className="font-mono text-xs font-semibold tabular-nums text-[#C92F3A] shrink-0">
        +{xpReward} XP
      </span>
    </div>
    {(primaryAction || secondaryActions) && (
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div>{primaryAction}</div>
        <div className="flex items-center gap-1">{secondaryActions}</div>
      </div>
    )}
  </Surface>
);

export type AchievementRarity = 'common' | 'rare' | 'epic' | 'legendary';

const RARITY_STYLES: Record<AchievementRarity, string> = {
  common: 'bg-[#FCEEEF] text-[#C92F3A]',
  rare: 'bg-[#EFF6FF] text-[#1D4ED8]',
  epic: 'bg-[#F5F3FF] text-[#6D28D9]',
  legendary: 'bg-[#FFFBEB] text-[#B45309]',
};

export const AchievementCard: React.FC<{
  title: string;
  description: string;
  conditionLabel: string;
  unlocked: boolean;
  unlockedAt?: string;
  rarity?: AchievementRarity;
  icon: React.ReactNode;
}> = ({
  title,
  description,
  conditionLabel,
  unlocked,
  unlockedAt,
  rarity = 'common',
  icon,
}) => (
  <Surface
    subtle={!unlocked}
    className={`p-4 flex items-start gap-3.5 ${unlocked ? 'border-[#F3C6C8]' : ''}`}
  >
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
        unlocked ? RARITY_STYLES[rarity] : 'bg-white border border-[#E5E7EB] text-[#9CA3AF]'
      }`}
    >
      {icon}
    </div>
    <div className="min-w-0 flex-1 space-y-1">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-semibold text-[#111111] truncate">{title}</p>
        <span
          className={`text-[11px] font-medium shrink-0 ${
            unlocked ? 'text-[#C92F3A]' : 'text-[#6B7280]'
          }`}
        >
          {unlocked ? 'Unlocked' : 'Locked'}
        </span>
      </div>
      <p className="text-xs text-[#6B7280] leading-relaxed">{description}</p>
      <p className="text-[11px] font-mono tabular-nums text-[#6B7280]">
        {unlocked && unlockedAt ? `Earned ${unlockedAt.slice(0, 10)}` : conditionLabel}
      </p>
    </div>
  </Surface>
);

export const LoadingState: React.FC<{ label?: string }> = ({ label = 'Loading workspace...' }) => (
  <div className="flex items-center justify-center py-14 text-sm text-[#6B7280] gap-2.5" role="status">
    <Loader2 className="w-4 h-4 animate-spin text-[#E5484D]" />
    <span>{label}</span>
  </div>
);

export const ErrorState: React.FC<{
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ title, message, actionLabel, onAction }) => (
  <div className="rounded-xl border border-[#F3C6C8] bg-[#FCEEEF] p-5 space-y-3" role="alert">
    <div className="flex items-start gap-3">
      <AlertTriangle className="w-5 h-5 text-[#C92F3A] shrink-0 mt-0.5" />
      <div className="space-y-1">
        <p className="text-sm font-semibold text-[#7F1D1D]">{title}</p>
        <p className="text-xs text-[#7F1D1D]/90 leading-relaxed">{message}</p>
      </div>
    </div>
    {actionLabel && onAction && (
      <Button variant="outline" size="sm" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);

export const ToastNotification: React.FC<{
  title: string;
  subtitle?: string;
  tone?: 'accent' | 'neutral' | 'error';
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}> = ({ title, subtitle, tone = 'accent', actionLabel, onAction, onDismiss }) => {
  const styles =
    tone === 'neutral'
      ? 'bg-[#111111] text-white border-[#111111]'
      : tone === 'error'
        ? 'bg-[#FCEEEF] text-[#7F1D1D] border-[#F3C6C8]'
        : 'bg-white text-[#111111] border-[#F3C6C8]';

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-nav-toast lg:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[calc(100%-2rem)] rounded-xl border px-4 py-3 shadow-[0_12px_32px_rgba(17,17,17,0.14)] flex items-center justify-between gap-3 oyl-fade-up ${styles}`}
    >
      <div className="min-w-0 flex-1">
        <p
          className={`text-xs font-semibold truncate ${
            tone === 'accent' ? 'text-[#C92F3A]' : ''
          }`}
        >
          {title}
        </p>
        {subtitle && (
          <p
            className={`text-xs truncate mt-0.5 ${
              tone === 'neutral' ? 'text-white/80' : 'text-[#374151]'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
              tone === 'neutral'
                ? 'bg-white/15 text-white hover:bg-white/25'
                : 'bg-[#FCEEEF] text-[#C92F3A] hover:bg-[#F9D8DA]'
            }`}
          >
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <IconButton onClick={onDismiss} aria-label="Dismiss notification">
            <X className="w-3.5 h-3.5" />
          </IconButton>
        )}
      </div>
    </div>
  );
};

export const ConfirmationDialog: React.FC<{
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}> = ({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  danger = true,
  busy = false,
  onConfirm,
  onCancel,
}) => (
  <Modal open={open} onClose={onCancel} title={title}>
    <div className="space-y-5">
      <p className="text-sm text-[#374151] leading-relaxed">{message}</p>
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" disabled={busy} onClick={onCancel}>
          {cancelLabel}
        </Button>
        <Button variant={danger ? 'danger' : 'primary'} disabled={busy} onClick={onConfirm}>
          {busy ? 'Working...' : confirmLabel}
        </Button>
      </div>
    </div>
  </Modal>
);

export const FloatingActionButton: React.FC<{
  label: string;
  onClick: () => void;
  className?: string;
}> = ({ label, onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`fixed bottom-nav-fab lg:bottom-8 right-4 lg:right-8 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#E5484D] text-white shadow-[0_8px_20px_rgba(229,72,77,0.3)] hover:bg-[#C92F3A] active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] focus-visible:ring-offset-2 ${className}`}
  >
    <Plus className="w-6 h-6" />
  </button>
);

export const FormField: React.FC<{
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}> = ({ label, hint, error, children }) => (
  <div className="space-y-1.5">
    <label className="block text-xs font-medium text-[#111111]">{label}</label>
    {children}
    {error ? (
      <p className="text-xs text-[#C92F3A]" role="alert">
        {error}
      </p>
    ) : hint ? (
      <p className="text-xs text-[#6B7280]">{hint}</p>
    ) : null}
  </div>
);

export const InputField: React.FC<
  React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    hint?: string;
    error?: string;
  }
> = ({ label, hint, error, ...inputProps }) => (
  <FormField label={label} hint={hint} error={error}>
    <Input {...inputProps} />
  </FormField>
);

export const SelectField: React.FC<
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    label: string;
    hint?: string;
    error?: string;
  }
> = ({ label, hint, error, children, ...selectProps }) => (
  <FormField label={label} hint={hint} error={error}>
    <Select {...selectProps}>{children}</Select>
  </FormField>
);

export const PrimaryButton = Button;

export const SecondaryButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = (props) => (
  <Button variant="outline" {...props} />
);

export const SplashScreen: React.FC = () => (
  <div
    className="relative min-h-[100dvh] bg-[#0B0A10] text-white flex flex-col items-center justify-center px-6 overflow-hidden"
    role="status"
    aria-live="polite"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(229,62,77,0.38)_0%,rgba(165,24,46,0.14)_40%,transparent_72%)] blur-3xl"
    />
    <div className="relative z-10 flex flex-col items-center text-center space-y-5 max-w-xs w-full">
      <div className="relative flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute -inset-7 rounded-full border border-[#E53E4D]/30 shadow-[0_0_50px_rgba(229,62,77,0.28)]"
        />
        <OylLogoMark size={74} />
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold tracking-[0.26em] uppercase text-white">OYL</p>
        <p className="text-xs text-white/80 tracking-[0.12em]">Own Your Life</p>
      </div>
      <div className="w-52 space-y-2.5 pt-5">
        <p className="text-[11px] text-white/70 tracking-[0.04em]">Loading your journey...</p>
        <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
          <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#C92F3A] via-[#E53E4D] to-[#FF6B78] oyl-splash-bar" />
        </div>
      </div>
    </div>
  </div>
);

export const LevelUpOverlay: React.FC<{
  title: string;
  subtitle: string;
  badgeText?: string;
  onDismiss: () => void;
}> = ({ title, subtitle, badgeText, onDismiss }) => (
  <div
    className="fixed inset-0 z-50 bg-[#0B0A10]/92 flex items-center justify-center p-5 backdrop-blur-sm"
    role="dialog"
    aria-modal="true"
    aria-label={title}
    onClick={onDismiss}
  >
    <div
      className="relative w-full max-w-sm rounded-3xl border border-[#FBBF24]/25 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.34),rgba(58,20,28,0.92)_42%,#0D0C12_100%)] p-7 text-center text-white shadow-[0_24px_60px_rgba(0,0,0,0.62)] space-y-5 oyl-fade-up"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Close level up celebration"
        className="absolute top-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-xl text-white/70 hover:text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53E4D]"
      >
        <X className="w-4 h-4" />
      </button>
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-[#FBBF24]/30 to-[#F59E0B]/10 border border-[#FBBF24]/50 text-[#FCD34D] shadow-[0_0_55px_rgba(245,158,11,0.45)]">
        <Crown className="w-12 h-12 drop-shadow-[0_2px_10px_rgba(251,191,36,0.55)]" />
      </div>
      <div className="space-y-1.5">
        <p className="font-fantasy text-3xl font-semibold tracking-wide text-[#FCD34D] drop-shadow-[0_2px_14px_rgba(245,158,11,0.35)]">
          Level Up!
        </p>
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-sm font-medium text-[#FDE68A]">{subtitle}</p>
        {badgeText && (
          <p className="pt-1 font-mono text-base font-bold tabular-nums text-[#FCD34D]">
            {badgeText}
          </p>
        )}
      </div>
      <Button onClick={onDismiss} size="lg" className="w-full rounded-full">
        Continue
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  </div>
);
