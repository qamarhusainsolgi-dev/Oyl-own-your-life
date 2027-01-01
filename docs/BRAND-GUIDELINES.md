# OYL — Own Your Life Brand Guidelines

## 1. Brand Identity

- **Name**: OYL — Own Your Life
- **Positioning**: A Personal Life Operating System connecting real-life productivity, habits, learning, physical development, and finances with transparent RPG progression and an optional fantasy world (Aetheria).
- **Promise**: *Take control. Make progress. Become stronger.*
- **Core Message**: *Plan. Progress. Level Up.*
- **Personality**: Encouraging, non-judgmental, disciplined, grounded, clear. Never childish, loud, corporate, or cluttered.

## 2. Logo Family & Usage Rules

All marks are implemented as crisp vector components in `src/components/OylBrand.tsx` and mirrored in `/public/favicon.svg` and `/public/icon.svg`.

| Variant | Component / Asset | Primary Context |
| --- | --- | --- |
| Symbol-only | `OylLogoMark` | Splash screen, tight chrome, monochrome stamps |
| Wordmark | `OylWordmarkText` | Editorial headers paired separately from mark |
| Primary horizontal lockup | `OylPrimaryLogo` | Desktop sidebar, onboarding header |
| Compact mobile logo | `OylCompactLogo` | Narrow mobile app headers |
| App icon tile | `OylAppIconTile` / `/public/icon.svg` | PWA home screen, launcher previews, favicon |

### Clearspace & Color Rules
- Maintain clearspace equal to at least **1/4 of the mark height** on all four sides.
- **Light surfaces (`#FFFFFF`, `#FAFAFA`)**: Use default crimson peak (`#E5484D` / `#C92F3A`) with `#111111` wordmark.
- **Dark surfaces (`#0D0D10`)**: Use crimson peak with `#FFFFFF` wordmark, or `monochrome="light"` for low-contrast embossing.
- Never stretch, skew, rotate, add drop shadows, or recolor the mark outside OYL's crimson and monochrome tokens.

## 3. Color & Typography Signature

- **Signature palette**: Off-white canvas (`#FAFAFA`), pure white cards (`#FFFFFF`), ink black (`#111111`), cool muted gray (`#6B7280`), hairline border (`#E5E7EB`), and OYL crimson (`#E5484D` / `#C92F3A` / `#FCEEEF`).
- **Interface type**: **Inter** across all daily productivity surfaces.
- **Fantasy accent type**: **Cinzel** reserved strictly for Welcome, Level-Up, and Aetheria canon headings.
- **Figures & ledger type**: **JetBrains Mono** (`tabular-nums`) for XP, streaks, percentages, dates, and currency amounts.

## 4. Brand Voice & Copy Rules

### Tone Principles
1. **Encouraging without hype**: *"Your next opportunity always starts today."* / *"Every small action moves you forward."*
2. **Clear and direct**: Short headings, plain English labels, zero internal code IDs or developer file paths in UI copy.
3. **Non-judgmental**: Never shame missed days or reset progress aggressively. Missed habits are paused or skipped with zero XP penalty.
4. **Honest**: Never fabricate completion rates, streaks, transactions, or simulated AI responses.

### Do / Don't Examples
- **Do**: *"Aetheria world canon · Interactive simulation is planned for a future update."*
- **Don't**: *"World bible reference from docs/world · Phase W0/W1 · character_admin_heir."*
- **Do**: *"Small, steady progress compounds over time."*
- **Don't**: *"DON'T BREAK YOUR STREAK! You lost 50 XP!"*

## 5. Selective Fantasy Artwork

- Real-life daily views (Dashboard, Goals, Habits, Planner, Learning, Fitness, Skills, Finance, Analytics, Profile) remain crisp, calm, light-surface utility UI.
- Atmospheric dark artwork (Greywatch valley banner, House Valemont crest, Welcome backdrop) appears strictly at **brand moments** (Onboarding, Level-Up overlay) and inside the **Aetheria** world companion so reality and fiction remain visually distinct.
