export const MEDIA_ASSETS = {
  introHero: '/src/assets/images/oyl_intro_hero_1798512678429.jpg',
  greywatchBanner: '/src/assets/images/aetheria_greywatch_banner_1798512677424.jpg',
  valemontCrest: '/src/assets/images/aetheria_valemont_crest_1798512678452.jpg',
} as const;

/**
 * User-facing rank tiers matching getRankTitle() in src/engine/progression.ts
 * and the exact formula Total XP = 50 * L * (L - 1).
 */
export const OYL_RANKS = [
  { range: 'Levels 1–4', title: 'Initiate', minXp: 0 },
  { range: 'Levels 5–9', title: 'Apprentice', minXp: 1000 },
  { range: 'Levels 10–14', title: 'Practitioner', minXp: 4500 },
  { range: 'Levels 15–24', title: 'Adept', minXp: 10500 },
  { range: 'Levels 25–34', title: 'Vanguard', minXp: 30000 },
  { range: 'Levels 35–49', title: 'Architect', minXp: 59500 },
  { range: 'Level 50+', title: 'Sovereign', minXp: 122500 },
] as const;
