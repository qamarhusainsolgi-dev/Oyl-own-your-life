# OYL — User-Facing Documentation Cleanup Report

**Date:** 2026-12-28  
**Scope:** Separate internal product, roadmap, and worldbuilding documentation from the user-facing OYL application without deleting repository documentation or altering working app architecture.

## 1. What Was Exposed Previously
- **`src/views/GuideView.tsx` ("OYL Guide")** blended internal documentation with user help:
  - Labeled *"Product Manual & Philosophy"*.
  - Included **"Replay Introduction"** (duplicated from Profile & Backup) and **"Explore Aetheria"** (linking into draft worldbuilding specs).
  - Rendered `OYL_ROADMAP_PHASES` from `src/data/docsContent.ts`, exposing internal milestones (*Update 01 · Active Foundation*, *Phase W0 · World Schema Foundation*, *Phase W1 · First Playable Region*, *Phase W2 · Adaptive Intelligence*, and schema/registry implementation terminology).
  - Lacked practical user help for getting started, local backups/restore preview, and troubleshooting.
- **`src/views/AetheriaView.tsx`** exposed draft World Bible documentation as if it were an active app module:
  - Displayed *"Initial Canon Draft"*, *"Canon status labels"* (*Established / Provisional / Secret / Rumour / Unknown*), kingdom/settlement draft notes, character dossiers, and fictional Concord currency tables.
- **`src/data/docsContent.ts`** bundled internal roadmap phases, product pillars, principles, and Aetheria worldbuilding canon into the production client JavaScript bundle.
- **Navigation and screen copy** referenced *"Aetheria World Bible"*, *"Companion lore"*, and fictional Aetheria currency in `ExploreView.tsx`, `DashboardView.tsx`, and `FinanceView.tsx`.

## 2. Internal Content Removed from Production UI & Preserved in Repository
- **Archived to `docs/world/AETHERIA-CANON-DRAFT.md`:** Full Aetheria canon draft (Veilfall, Three Laws of Aether Magic, mastery tiers, five kingdoms, Greywatch March settlements/landmarks/sites, House Valemont character notes, Concord economy reference) and archived internal roadmap phase notes.
- **Cleaned `src/data/docsContent.ts`:** Removed `OYL_PILLARS`, `OYL_PRINCIPLES`, `OYL_ROADMAP_PHASES`, `AETHERIA_KINGDOMS`, `MAGIC_LAWS`, `MAGIC_TIERS`, `CANON_LABELS`, `GREYWATCH_SETTLEMENTS`, `GREYWATCH_LANDMARKS`, `GREYWATCH_SITES`, and `CONCORD_PRICES`. Kept only user-facing `MEDIA_ASSETS` and `OYL_RANKS` (verified against `getRankTitle` in `src/engine/progression.ts`).
- **Existing `docs/` files preserved untouched:** `DESIGN-SYSTEM.md`, `BRAND-GUIDELINES.md`, `UI-IMPLEMENTATION-REPORT.md`, and `UPDATE-01-VERIFICATION.md` remain intact in the repository.

## 3. What Remains in the User-Facing Help & Guide (`src/views/GuideView.tsx`)
1. **Welcome to OYL** — plain-language introduction and *Plan · Progress · Level Up* overview.
2. **Getting Started** — five practical steps with direct buttons into Profile & Backup, Goals, Habits, Daily Planner, and Progress & Achievements.
3. **Understanding Progression** — exact implemented XP rewards pulled directly from `FIXED_REWARD_XP` and `DIFFICULTY_XP`, the `50 × L × (L − 1)` formula, interactive Level calculator, verified rank tiers, achievement rules, and the 10 tracked attributes.
4. **Managing Your Data** — plain-language explanation of local storage, exporting JSON backups, safe Restore Preview validation, and what to know before restoring.
5. **Help & Troubleshooting** — interactive FAQ covering mobile navigation, Retry Load / Retry Save recovery banners, backup validation errors, Replay Intro location, non-punitive missed days, and offline usage.
6. **Coming to OYL** — friendly, non-technical summary of upcoming ideas with no internal phase codes, task lists, or promised release dates.

## 4. How Aetheria Is Handled
- Replaced the exposed World Bible draft screen with a clean **Coming Soon** preview in `src/views/AetheriaView.tsx` using OYL's approved palette and existing artwork.
- Clearly states that Aetheria is not available to play yet and stays separate from real-life records.
- Provides clean navigation back to Home and Help & Guide.
- Bottom navigation (`Home · Explore · Progress · World · Profile`) remains intact with zero broken links.

## 5. Routes & Navigation Entries Changed
- `src/data/navConfig.ts`: Renamed `guide` label from `OYL Guide` to `Help & Guide` (short label: `Guide`); renamed sidebar group `World & Guides` to `World & Help`.
- `src/App.tsx`: Removed unused `onReplayIntro` prop from `GuideView` (`Replay Intro` remains accessible inside `ProfileView`).
- `src/views/ExploreView.tsx`: Updated `aetheria` card to *Aetheria / Coming soon* and `guide` card to *Help & Guide / User help*; updated section heading to *Progress, World & Help*.
- `src/views/DashboardView.tsx`: Renamed `OYL Guide` button to `Help & Guide`; updated Aetheria gateway card to *Coming Soon · Optional World*.
- `src/views/FinanceView.tsx`: Removed mention of fictional Aetheria currency from subtitle.
- `src/views/OnboardingView.tsx`: Clarified that Aetheria is coming in a future update.

## 6. Verification Results
- Internal leak grep across `src/`: pending verification run immediately after this report.
- `npm run build` / `compile_applet`, `npm run lint` (`tsc --noEmit`), and unit tests (`oyl-core`, `xp-engine`, `personal-dev`, `data-safety`): executed after this file write; results reported in final summary.
- `npx cap sync android`: executed after successful build.

## 7. Remaining Limitations
- No git remote or deployment credentials are configured in this workspace, so changes cannot be committed, pushed to GitHub, or deployed to Cloudflare Workers from here.
- Visual verification on physical Android devices and GitHub Actions APK compilation remain external steps after pushing to GitHub.
