import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Button, IconButton } from './components/UI';
import {
  AppHeader,
  BottomNavigation,
  LevelUpOverlay,
  LoadingState,
  SplashScreen,
  ToastNotification,
} from './components/DesignSystem';
import { OylPrimaryLogo } from './components/OylBrand';
import { OfflineIndicator } from './components/OfflineIndicator';
import { EvolveProvider, useEvolve } from './context/EvolveContext';
import { OnlineProvider, useOnline } from './context/OnlineContext';
import { NAV_GROUPS, NAV_META } from './data/navConfig';
import { useDocumentMeta } from './hooks/useDocumentMeta';
import { configureNativeChrome, hideNativeSplash, registerAndroidBackButton } from './platform/nativeBridge';
import {
  AETHERIA_UPDATED_EVENT,
  getEquippedCosmetics,
  loadAetheriaProgress,
} from './engine/aetheriaEngine';
import {
  applyThemeToDocument,
  getThemePreference,
  maybeTriggerLocalDailyReminder,
} from './utils/localPreferences';
import type { NavSection } from './types/evolve';
import { DashboardView } from './views/DashboardView';
import { OnboardingView } from './views/OnboardingView';

const AetheriaView = lazy(() =>
  import('./views/AetheriaView').then((m) => ({ default: m.AetheriaView }))
);
const AnalyticsView = lazy(() =>
  import('./views/AnalyticsView').then((m) => ({ default: m.AnalyticsView }))
);
const AttributesView = lazy(() =>
  import('./views/AttributesView').then((m) => ({ default: m.AttributesView }))
);
const ExploreView = lazy(() =>
  import('./views/ExploreView').then((m) => ({ default: m.ExploreView }))
);
const FinanceView = lazy(() =>
  import('./views/FinanceView').then((m) => ({ default: m.FinanceView }))
);
const FitnessView = lazy(() =>
  import('./views/FitnessView').then((m) => ({ default: m.FitnessView }))
);
const GoalsView = lazy(() =>
  import('./views/GoalsView').then((m) => ({ default: m.GoalsView }))
);
const GuideView = lazy(() =>
  import('./views/GuideView').then((m) => ({ default: m.GuideView }))
);
const HabitsView = lazy(() =>
  import('./views/HabitsView').then((m) => ({ default: m.HabitsView }))
);
const LearningView = lazy(() =>
  import('./views/LearningView').then((m) => ({ default: m.LearningView }))
);
const MentalSocialView = lazy(() =>
  import('./views/MentalSocialView').then((m) => ({ default: m.MentalSocialView }))
);
const MentorView = lazy(() =>
  import('./views/MentorView').then((m) => ({ default: m.MentorView }))
);
const MissionsView = lazy(() =>
  import('./views/MissionsView').then((m) => ({ default: m.MissionsView }))
);
const PlannerView = lazy(() =>
  import('./views/PlannerView').then((m) => ({ default: m.PlannerView }))
);
const ProfileView = lazy(() =>
  import('./views/ProfileView').then((m) => ({ default: m.ProfileView }))
);
const SkillsView = lazy(() =>
  import('./views/SkillsView').then((m) => ({ default: m.SkillsView }))
);
const AdminView = lazy(() =>
  import('./views/AdminView').then((m) => ({ default: m.AdminView }))
);

const OylShell: React.FC = () => {
  const {
    data,
    isLoading,
    storageStatus,
    storageError,
    retryLoadFromStorage,
    retrySaveToStorage,
    progressionNotice,
    dismissProgressionNotice,
    undoNotice,
    dismissUndoNotice,
    triggerUndoNotice,
  } = useEvolve();
  const { isStaff } = useOnline();
  const [section, setSection] = useState<NavSection>('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [exitToast, setExitToast] = useState(false);
  const [swUpdateHandler, setSwUpdateHandler] = useState<(() => void) | null>(null);
  const [autostartBypass] = useState<boolean>(() => {
    try {
      return new URLSearchParams(window.location.search).get('autostart') === '1';
    } catch {
      return false;
    }
  });
  const [avatarFrameClass, setAvatarFrameClass] = useState<string>(() => {
    const p = loadAetheriaProgress();
    return p.equippedFrameId === 'frame_crimson'
      ? ''
      : getEquippedCosmetics(p).frame.ringClass ?? '';
  });

  const historyStackRef = useRef<NavSection[]>([]);
  const lastBackPressRef = useRef<number>(0);

  useEffect(() => {
    const syncFrame = () => {
      const p = loadAetheriaProgress();
      setAvatarFrameClass(
        p.equippedFrameId === 'frame_crimson'
          ? ''
          : getEquippedCosmetics(p).frame.ringClass ?? ''
      );
    };
    window.addEventListener(AETHERIA_UPDATED_EVENT, syncFrame);
    return () => window.removeEventListener(AETHERIA_UPDATED_EVENT, syncFrame);
  }, []);

  useDocumentMeta(section);

  useEffect(() => {
    const syncTheme = () => {
      const effective = applyThemeToDocument(getThemePreference());
      void configureNativeChrome(effective);
    };
    syncTheme();
    const media = typeof window !== 'undefined' && window.matchMedia
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;
    if (!media) return;
    const onChange = () => {
      if (getThemePreference() === 'system') syncTheme();
    };
    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      void hideNativeSplash();
    }
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;
    maybeTriggerLocalDailyReminder();
    const timer = window.setInterval(maybeTriggerLocalDailyReminder, 60_000);
    return () => window.clearInterval(timer);
  }, [isLoading]);

  useEffect(() => {
    const onUpdateReady = (event: Event) => {
      const detail = (event as CustomEvent<{ applyUpdate?: () => void }>).detail;
      if (detail?.applyUpdate) {
        setSwUpdateHandler(() => detail.applyUpdate!);
      }
    };
    window.addEventListener('oyl:sw-update-ready', onUpdateReady);
    return () => window.removeEventListener('oyl:sw-update-ready', onUpdateReady);
  }, []);

  const navigate = useCallback(
    (next: NavSection) => {
      setDrawerOpen(false);
      if (next === section) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return;
      }
      setSection((current) => {
        if (next === 'dashboard') {
          historyStackRef.current = [];
        } else {
          const stack = historyStackRef.current;
          if (stack[stack.length - 1] !== current) {
            stack.push(current);
          }
          if (stack.length > 20) stack.shift();
        }
        return next;
      });
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      try {
        window.history.pushState({ oylSection: next }, '', `#${next}`);
      } catch {
        // Ignore history API errors inside restricted frames
      }
    },
    [section]
  );

  const goBack = useCallback(() => {
    if (historyStackRef.current.length > 0) {
      const previous = historyStackRef.current.pop() ?? 'dashboard';
      setSection(previous);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }
    setSection('dashboard');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Android hardware / gesture back button handler
  useEffect(() => {
    return registerAndroidBackButton(() => {
      if (drawerOpen) {
        setDrawerOpen(false);
        return true;
      }
      if (historyStackRef.current.length > 0) {
        const previous = historyStackRef.current.pop() ?? 'dashboard';
        setSection(previous);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return true;
      }
      if (section !== 'dashboard') {
        setSection('dashboard');
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return true;
      }
      const now = Date.now();
      if (now - lastBackPressRef.current < 2000) {
        return false;
      }
      lastBackPressRef.current = now;
      setExitToast(true);
      window.setTimeout(() => setExitToast(false), 2000);
      return true;
    });
  }, [drawerOpen, section]);

  useEffect(() => {
    const applyHashSection = () => {
      const rawHash = window.location.hash.replace(/^#/, '').trim() as NavSection;
      if (rawHash && rawHash in NAV_META) {
        setSection(rawHash);
      }
    };
    applyHashSection();
    window.addEventListener('hashchange', applyHashSection);
    return () => window.removeEventListener('hashchange', applyHashSection);
  }, []);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      if (drawerOpen) {
        setDrawerOpen(false);
        return;
      }
      const prevSection = event.state?.oylSection as NavSection | undefined;
      if (prevSection && NAV_META[prevSection]) {
        setSection(prevSection);
      } else {
        setSection('dashboard');
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [drawerOpen]);

  if (isLoading) {
    return <SplashScreen />;
  }

  if (!autostartBypass && !data.preferences.onboardingCompleted) {
    return <OnboardingView onDone={() => {}} />;
  }

  const renderContent = () => {
    switch (section) {
      case 'dashboard':
        return <DashboardView onNavigate={navigate} />;
      case 'explore':
        return <ExploreView onNavigate={navigate} />;
      case 'planner':
        return <PlannerView />;
      case 'habits':
        return <HabitsView />;
      case 'goals':
        return <GoalsView />;
      case 'missions':
        return <MissionsView />;
      case 'attributes':
        return <AttributesView />;
      case 'learning':
        return <LearningView />;
      case 'fitness':
        return <FitnessView />;
      case 'skills':
        return <SkillsView />;
      case 'finance':
        return <FinanceView />;
      case 'mental':
        return <MentalSocialView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'aetheria':
        return <AetheriaView onNavigate={navigate} />;
      case 'guide':
        return <GuideView onNavigate={navigate} />;
      case 'mentor':
        return <MentorView onNavigate={navigate} />;
      case 'profile':
        return <ProfileView onNavigate={navigate} />;
      case 'admin':
        return <AdminView />;
      default:
        return <DashboardView onNavigate={navigate} />;
    }
  };

  const renderNavItems = (isDrawer = false) => {
    const groups = isStaff
      ? [
          ...NAV_GROUPS,
          { label: 'Administration', items: ['admin' as NavSection] },
        ]
      : NAV_GROUPS;
    return groups.map((group) => (
      <div key={group.label} className="space-y-1">
        <p className="px-3 pb-1 text-[11px] font-medium text-[#6B7280]">{group.label}</p>
        {group.items.map((id) => {
          const { label, Icon } = NAV_META[id];
          const active = section === id;
          return (
            <button
              key={id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => navigate(id)}
              className={`w-full flex items-center gap-3 px-3 ${
                isDrawer ? 'min-h-[44px]' : 'min-h-[40px]'
              } rounded-lg text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] ${
                active
                  ? 'bg-[#FCEEEF] text-[#C92F3A]'
                  : 'text-[#374151] hover:bg-[#F3F4F6] hover:text-[#111111]'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{label}</span>
            </button>
          );
        })}
      </div>
    ));
  };

  return (
    <div className="min-h-[100dvh] bg-[#F4F3F8] text-[#12131A] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 border-r border-[#E5E7EB] bg-white sticky top-0 h-screen">
        <div className="px-5 py-3.5 border-b border-[#E5E7EB] h-14 flex items-center">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] rounded-lg"
            aria-label="OYL Home"
          >
            <OylPrimaryLogo markSize={26} />
          </button>
        </div>

        <nav
          aria-label="Workspace navigation"
          className="flex-1 overflow-y-auto px-3 py-4 space-y-6"
        >
          {renderNavItems(false)}
        </nav>

        <div className="px-5 py-4 border-t border-[#E5E7EB] text-xs text-[#6B7280]">
          Plan. Progress. Level Up.
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <AppHeader
          currentSection={section}
          sectionTitle={NAV_META[section].label}
          displayName={data.preferences.displayName}
          avatarDataUrl={data.preferences.avatarDataUrl}
          avatarPreset={data.preferences.avatarPreset}
          avatarFrameClass={avatarFrameClass || undefined}
          showBack={section !== 'dashboard'}
          onBack={goBack}
          onHome={() => navigate('dashboard')}
          onOpenProfile={() => navigate('profile')}
          onOpenMenu={() => setDrawerOpen(true)}
        />

        {/* Storage Error Recovery Banner (never silent, preserves unsaved edits) */}
        {(storageStatus === 'load_error' || storageStatus === 'write_error') && (
          <div className="bg-[#FCEEEF] border-b border-[#F3C6C8]" role="alert">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-[#7F1D1D]">
                {storageStatus === 'load_error'
                  ? `Local storage could not be read (${storageError ?? 'unknown error'}). Automatic saving is paused to protect existing data.`
                  : `Local save failed (${storageError ?? 'write error'}). Your unsaved changes remain in memory—retry save or export a JSON backup.`}
              </p>
              {storageStatus === 'load_error' ? (
                <Button variant="outline" size="sm" onClick={() => void retryLoadFromStorage()}>
                  Retry Load
                </Button>
              ) : (
                <Button variant="outline" size="sm" onClick={() => void retrySaveToStorage()}>
                  Retry Save
                </Button>
              )}
            </div>
          </div>
        )}

        {/* Viewport Content */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-nav-safe lg:pb-12">
          <Suspense fallback={<LoadingState label="Loading screen..." />}>
            {renderContent()}
          </Suspense>
        </main>

        <BottomNavigation activeSection={section} onNavigate={navigate} />
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-[#111111]/50 flex justify-end"
          onClick={() => setDrawerOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="All OYL Modules"
        >
          <div
            className="w-full max-w-xs bg-white h-full border-l border-[#E5E7EB] flex flex-col oyl-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E5E7EB] shrink-0">
              <OylPrimaryLogo markSize={22} />
              <IconButton onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                <X className="w-4 h-4" />
              </IconButton>
            </div>
            <nav
              aria-label="All modules navigation"
              className="flex-1 overflow-y-auto px-3 py-4 space-y-5"
            >
              {renderNavItems(true)}
            </nav>
            <div className="border-t border-[#E8E6F0] px-4 py-3.5 shrink-0 pb-safe">
              <p className="text-xs text-[#686B7B] text-center">
                Private Local-First · Own Your Life
              </p>
            </div>
          </div>
        </div>
      )}

      {exitToast && (
        <ToastNotification title="Press back again to exit OYL" tone="neutral" />
      )}
      {swUpdateHandler && !exitToast && !progressionNotice && !undoNotice && (
        <ToastNotification
          title="New version ready"
          subtitle="Refresh to load the latest offline update."
          tone="neutral"
          actionLabel="Refresh"
          onAction={() => swUpdateHandler()}
          onDismiss={() => setSwUpdateHandler(null)}
        />
      )}
      {undoNotice && !exitToast && !progressionNotice && (
        <ToastNotification
          title={undoNotice.title}
          subtitle={undoNotice.subtitle}
          tone="neutral"
          actionLabel="Undo"
          onAction={triggerUndoNotice}
          onDismiss={dismissUndoNotice}
        />
      )}
      {progressionNotice && progressionNotice.kind === 'level_up' && !exitToast && (
        <LevelUpOverlay
          title={progressionNotice.title}
          subtitle={progressionNotice.subtitle}
          badgeText={progressionNotice.badgeText}
          onDismiss={dismissProgressionNotice}
        />
      )}
      {progressionNotice &&
        (progressionNotice.kind === 'achievement' || progressionNotice.kind === 'streak_freeze') &&
        !exitToast && (
        <ToastNotification
          title={progressionNotice.title}
          subtitle={progressionNotice.subtitle}
          tone="accent"
          onDismiss={dismissProgressionNotice}
        />
      )}
      <OfflineIndicator />
    </div>
  );
};

export function App() {
  return (
    <EvolveProvider>
      <OnlineProvider>
        <OylShell />
      </OnlineProvider>
    </EvolveProvider>
  );
}

export default App;
