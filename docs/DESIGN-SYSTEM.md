# OYL — Own Your Life Design System

This document defines the authoritative visual tokens, typography, navigation map, icon rules, and reusable component library implemented in `src/index.css`, `src/data/navConfig.ts`, `src/components/OylBrand.tsx`, `src/components/UI.tsx`, and `src/components/DesignSystem.tsx`.

## 1. Color System

All colors are declared as Tailwind v4 `@theme` tokens in `src/index.css`. Avoid introducing ad-hoc rainbow accents on individual screens.

### Brand & Core Surfaces

| Role | CSS Token | Value | Usage |
| --- | --- | --- | --- |
| App canvas | `--color-oyl-bg` | `#FAFAFA` | Primary page background |
| Elevated surface | `--color-oyl-surface` | `#FFFFFF` | Cards, lists, modals, header, bottom bar |
| Neutral surface | `--color-oyl-neutral` | `#F3F4F6` | Tab tracks, locked achievement wells, subtle panels |
| Hairline border | `--color-oyl-border` | `#E5E7EB` | Card outlines, list dividers, inputs |
| Strong border | `--color-oyl-border-strong` | `#D1D5DB` | Checkbox frames, scrollbar thumb |
| Primary text | `--color-oyl-ink` | `#111111` | Headings, active labels, key metrics |
| Body text | `--color-oyl-body` | `#374151` | Long-form descriptions |
| Secondary text | `--color-oyl-muted` | `#6B7280` | Metadata, subtitles, inactive tabs |
| Showcase dark | `--color-oyl-dark` | `#0D0D10` | Splash screen, Level-Up overlay, app icon tile |
| Primary red | `--color-oyl-red` | `#E5484D` | Primary actions, progress rings, completed dots, FAB |
| Dark red | `--color-oyl-red-dark` | `#C92F3A` | Hover states, XP figures, active text links |
| Pressed red | `--color-oyl-red-pressed` | `#B22530` | Active press feedback |
| Soft red | `--color-oyl-red-soft` | `#FCEEEF` | Active nav state, featured quest, core-loop icon wells |
| Soft red border | `--color-oyl-red-border` | `#F3C6C8` | Soft red highlight borders |

### Semantic Tokens

| State | Foreground Token | Soft Surface Token | Border Token |
| --- | --- | --- | --- |
| Success | `--color-oyl-success` (`#047857`) | `#ECFDF5` | `#A7F3D0` |
| Warning | `--color-oyl-warning` (`#B45309`) | `#FFFBEB` | `#FDE68A` |
| Error | `--color-oyl-error` (`#C92F3A`) | `#FCEEEF` | `#F3C6C8` |
| Info | `--color-oyl-info` (`#1D4ED8`) | `#EFF6FF` | `#BFDBFE` |
| Disabled | `--color-oyl-disabled` (`#9CA3AF`) | `#F3F4F6` | — |
| XP / Progression | `--color-oyl-xp` (`#C92F3A`) | `--color-oyl-xp-track` (`#F3F4F6`) | — |

### Achievement Rarity Tokens

| Rarity | Token | Value | Usage |
| --- | --- | --- | --- |
| Common | `--color-oyl-rarity-common` | `#6B7280` | Entry milestones |
| Rare | `--color-oyl-rarity-rare` | `#1D4ED8` | Consistent multi-day or multi-step progress |
| Epic | `--color-oyl-rarity-epic` | `#6D28D9` | Deep mastery or high-level milestones |
| Legendary | `--color-oyl-rarity-legendary` | `#B45309` | Long-term discipline and peak rank badges |

Dashboard Quick Access tiles stay anchored strictly inside OYL's crimson/monochrome identity (`#FCEEEF`/`#C92F3A` for core loop modules; `#F3F4F6`/`#111111` for growth and ledger modules).

## 2. Typography

Loaded via `index.html` and mapped in `src/index.css`:

- **Primary UI (`--font-sans`)**: `Inter` — all headings, body copy, forms, cards, tabs, and navigation.
- **Fantasy / Special Moments (`--font-display` / `.font-fantasy`)**: `Cinzel` — strictly reserved for the Welcome screen headline, Level-Up celebration moment, and Aetheria world canon headings.
- **Numeric / Tabular (`--font-mono` + `.tabular-nums`)**: `JetBrains Mono` — XP figures, streaks, progress percentages, dates, and financial amounts.

## 3. Radii & Elevation

- `--radius-card`: `0.75rem` (`rounded-xl`) — cards, hero banners, surfaces.
- `--radius-control`: `0.5rem` (`rounded-lg`) — buttons, inputs, segmented tab tracks.
- `--radius-modal`: `1rem` (`rounded-2xl`) — dialogs, sheets, overlays.
- `--shadow-subtle`: `0 1px 2px rgba(17, 17, 17, 0.04)` — light card lift.
- `--shadow-overlay`: `0 12px 32px rgba(17, 17, 17, 0.14)` — modals and drawers.

## 4. Navigation & Icon Authority (`src/data/navConfig.ts`)

Every section ID maps to one unique Lucide icon (`strokeWidth={1.8}`–`2.2`) so no icon collides across sidebar, drawer, Explore grid, Dashboard, or bottom navigation:

- **Mobile bottom tabs (`MOBILE_PRIMARY_TABS`)**: Home (`Home`) · Explore (`LayoutGrid`) · Progress (`Award`) · World (`Compass`) · Profile (`User`).
- **Sidebar & Explore sections (`NAV_META`)**: Planner (`CalendarDays`), Habits (`Repeat`), Goals (`Flag`), Quests (`ScrollText`), Learning (`BookOpen`), Fitness (`Dumbbell`), Skills (`Wrench`), Finance (`Wallet`), Mental & Social (`MessageSquareText`), Analytics (`BarChart3`), Guide (`Library`), Mentor & Templates (`FileText`).

## 5. Logo Family & App Icons

- **`src/components/OylBrand.tsx`**: `OylLogoMark` (supports `monochrome?: 'light' | 'dark'`), `OylWordmarkText`, `OylPrimaryLogo`, `OylCompactLogo`, `OylAppIconTile`, and `OylWordmark` alias.
- **Web / PWA assets**: `/public/favicon.svg`, `/public/icon.svg`, and `/public/manifest.webmanifest` use the exact `#0D0D10` tile and `#E5484D`/`#C92F3A` geometric peak mark.

## 6. Consolidated Component Library

### Primitives (`src/components/UI.tsx`)
`PageContainer`, `Surface`, `Button`, `PrimaryButton`, `SecondaryButton`, `IconButton`, `Input`, `Textarea`, `Select`, `SectionHeader` (`as="h1" | "h2"`), `SegmentedTabs`, `ProgressBar` (`role="progressbar"`), `EmptyState`, `Modal`, `SplashScreen`.

### Domain & Shell Components (`src/components/DesignSystem.tsx`)
`AppHeader` (mobile back button when off root + desktop breadcrumb), `BottomNavigation` (crimson top indicator + `aria-current="page"`), `ProfileAvatar`, `LevelBadge`, `XPProgressBar`, `ProgressRing`, `ProgressCard`, `StatCard`, `GoalCard`, `HabitCard`, `QuestCard`, `AchievementCard` (rarity-styled), `InputField`, `SelectField`, `FormField`, `LoadingState`, `ErrorState`, `ConfirmationDialog`, `ToastNotification`, `FloatingActionButton`, `LevelUpOverlay`.

## 7. Performance, Accessibility & Motion

- **Low-end Android WebViews**: Modals avoid heavy `backdrop-blur`. Persistent header and bottom chrome use `.oyl-chrome`, which falls back cleanly to opaque white translucency without blur overhead when unsupported.
- **Accessibility**: Semantic `<h1>` hierarchy per view, `aria-current="page"` across all nav links, `role="progressbar"` on progress bars, `focus-visible` outlines, and `40px–44px` minimum touch targets on icon buttons and navigation items.
- **Motion**: Compositor-only keyframes (`oyl-splash-slide`, `oyl-fade-up`) respecting `prefers-reduced-motion: reduce`.
- **Data honesty & non-punitive UX**: Real local records only; skipped habit days never deduct XP.
