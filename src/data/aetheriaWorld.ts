import type { AttributeKey } from '../types/evolve';

export type KingdomId = 'aurelia' | 'veyrhold' | 'sylvaran' | 'thalassar' | 'drazhkar';

export interface AetheriaKingdom {
  id: KingdomId;
  name: string;
  epithet: string;
  capital: string;
  dynasty: string;
  academy: string;
  summary: string;
  affinityAttributes: AttributeKey[];
  accentHex: string;
  badgeBg: string;
  badgeText: string;
}

export interface AetheriaRegionNode {
  id: string;
  name: string;
  kind: 'settlement' | 'exploration' | 'restricted';
  travelNote: string;
  summary: string;
  coordinates: { x: number; y: number }; // % positions inside SVG map
  requirement: {
    label: string;
    minResonance: number;
    minSkillMinutes?: number;
    minStreak?: number;
    minActiveDays?: number;
  };
  dispatch?: {
    prompt: string;
    choices: Array<{
      id: string;
      label: string;
      outcome: string;
      rewardMarks: number;
      standingDelta: number;
      codexUnlockId?: string;
    }>;
  };
}

export interface AetheriaCodexEntry {
  id: string;
  category: 'history' | 'magic' | 'kingdoms' | 'economy' | 'people';
  title: string;
  status: 'Established' | 'Provisional' | 'Secret' | 'Rumour';
  summary: string;
  unlockRequirementLabel: string;
  minResonance: number;
  minSkillMinutes?: number;
  minStreak?: number;
  requiresNodeId?: string;
}

export const AETHERIA_MASTERY_TIERS = [
  { tier: 1, name: 'Unawakened', minResonance: 0 },
  { tier: 2, name: 'Initiate', minResonance: 60 },
  { tier: 3, name: 'Apprentice', minResonance: 180 },
  { tier: 4, name: 'Adept', minResonance: 400 },
  { tier: 5, name: 'Expert', minResonance: 750 },
  { tier: 6, name: 'Master', minResonance: 1250 },
  { tier: 7, name: 'Grandmaster', minResonance: 2000 },
  { tier: 8, name: 'Transcendent', minResonance: 3200 },
] as const;

export type MarketItemKind = 'frame' | 'title' | 'map_theme';

export interface AetheriaMarketItem {
  id: string;
  kind: MarketItemKind;
  name: string;
  description: string;
  costMarks: number;
  ringClass?: string;
  titleLabel?: string;
  mapPalette?: {
    glowCenter: string;
    glowEdge: string;
    river: string;
    forest: string;
    beacon: string;
    accentRoad: string;
  };
  defaultUnlocked?: boolean;
}

export const AETHERIA_MARKET_ITEMS: AetheriaMarketItem[] = [
  {
    id: 'frame_crimson',
    kind: 'frame',
    name: 'Crimson Ring',
    description: 'Standard OYL ember ring awarded to every traveler.',
    costMarks: 0,
    ringClass: 'ring-2 ring-[#E53E4D] ring-offset-2 ring-offset-white',
    defaultUnlocked: true,
  },
  {
    id: 'frame_gilded',
    kind: 'frame',
    name: 'Gilded Concord',
    description: 'Polished gold border minted by the House Valemont treasury.',
    costMarks: 40,
    ringClass: 'ring-[3px] ring-[#F59E0B] ring-offset-2 ring-offset-white shadow-[0_0_16px_rgba(245,158,11,0.45)]',
  },
  {
    id: 'frame_emerald',
    kind: 'frame',
    name: 'Verdant Ward',
    description: 'Deep emerald ring worn by steadfast stewards of Sylvaran.',
    costMarks: 65,
    ringClass: 'ring-[3px] ring-[#10B981] ring-offset-2 ring-offset-white shadow-[0_0_16px_rgba(16,185,129,0.4)]',
  },
  {
    id: 'frame_obsidian',
    kind: 'frame',
    name: 'Obsidian Watch',
    description: 'Double-glow crest reserved for relentless frontier veterans.',
    costMarks: 120,
    ringClass: 'ring-[3px] ring-[#6D28D9] ring-offset-2 ring-offset-white shadow-[0_0_18px_rgba(109,40,217,0.5)]',
  },
  {
    id: 'title_scout',
    kind: 'title',
    name: 'Frontier Scout',
    description: 'Display “Frontier Scout” beneath your name on Home & Profile.',
    costMarks: 25,
    titleLabel: 'Frontier Scout',
  },
  {
    id: 'title_steward',
    kind: 'title',
    name: 'Vale Steward',
    description: 'Trusted keeper of the Vale River crossings and supply roads.',
    costMarks: 60,
    titleLabel: 'Vale Steward',
  },
  {
    id: 'title_warden',
    kind: 'title',
    name: 'Aether Warden',
    description: 'Highest civic honor granted by the Greywatch council.',
    costMarks: 110,
    titleLabel: 'Aether Warden',
  },
  {
    id: 'map_night',
    kind: 'map_theme',
    name: 'Greywatch Slate',
    description: 'Classic twilight topographic survey of the March.',
    costMarks: 0,
    defaultUnlocked: true,
    mapPalette: {
      glowCenter: '#2A303D',
      glowEdge: '#0E1015',
      river: '#3B82F6',
      forest: '#1F3A32',
      beacon: '#FCD34D',
      accentRoad: '#E5484D',
    },
  },
  {
    id: 'map_crimson',
    kind: 'map_theme',
    name: 'Crimson Lantern',
    description: 'Warm ember cartography inspired by Valewatch night patrols.',
    costMarks: 35,
    mapPalette: {
      glowCenter: '#3B1D26',
      glowEdge: '#120A0E',
      river: '#F43F5E',
      forest: '#3A1F24',
      beacon: '#FDE68A',
      accentRoad: '#FB7185',
    },
  },
  {
    id: 'map_river',
    kind: 'map_theme',
    name: 'Silver River',
    description: 'Moonlit teal chart used by Thalassar river navigators.',
    costMarks: 75,
    mapPalette: {
      glowCenter: '#1A3442',
      glowEdge: '#081218',
      river: '#38BDF8',
      forest: '#164E4A',
      beacon: '#7DD3FC',
      accentRoad: '#F59E0B',
    },
  },
];

export const AETHERIA_KINGDOMS: AetheriaKingdom[] = [
  {
    id: 'aurelia',
    name: 'Aurelia',
    epithet: 'The Crownlands',
    capital: 'Solenne',
    dynasty: 'House Solaryn',
    academy: 'Grand Arcanum of Aurelia',
    summary:
      'Hereditary monarchy anchored by fertile plains, noble charters, and the Grand Arcanum. Greywatch March guards its frontier roads.',
    affinityAttributes: ['intelligence', 'knowledge'],
    accentHex: '#C92F3A',
    badgeBg: 'bg-[#FCEEEF]',
    badgeText: 'text-[#C92F3A]',
  },
  {
    id: 'veyrhold',
    name: 'Veyrhold',
    epithet: 'The Iron Dominion',
    capital: 'Khar Veyr',
    dynasty: 'House Veyr',
    academy: 'Royal Sword & Knight Academy',
    summary:
      'Disciplined northern fortress power famed for knightly orders, mountain citadels, mineral veins, and relentless physical training.',
    affinityAttributes: ['physical_fitness', 'discipline'],
    accentHex: '#334155',
    badgeBg: 'bg-[#F3F4F6]',
    badgeText: 'text-[#111111]',
  },
  {
    id: 'sylvaran',
    name: 'Sylvaran',
    epithet: 'The Verdant Throne',
    capital: 'Lethariel',
    dynasty: 'House Elarion',
    academy: 'Sylvaran Verdant College',
    summary:
      'Ancient western woodland realm governed with grove stewards, preserving spirit pacts, calm reflection, and creative craft.',
    affinityAttributes: ['mental_strength', 'creativity'],
    accentHex: '#047857',
    badgeBg: 'bg-[#ECFDF5]',
    badgeText: 'text-[#047857]',
  },
  {
    id: 'thalassar',
    name: 'Thalassar',
    epithet: 'The Tidebound League',
    capital: 'Pelagos',
    dynasty: 'House Nereth',
    academy: 'Navigator & Commerce Institute',
    summary:
      'Crowned maritime league whose merchant fleets, diplomatic envoys, and sea charts shape continental trade standards.',
    affinityAttributes: ['financial_intelligence', 'social_intelligence'],
    accentHex: '#1D4ED8',
    badgeBg: 'bg-[#EFF6FF]',
    badgeText: 'text-[#1D4ED8]',
  },
  {
    id: 'drazhkar',
    name: 'Drazhkar',
    epithet: 'The Ember Marches',
    capital: 'Ashkar',
    dynasty: 'House Drazh',
    academy: 'Drazhkar Crucible Institute',
    summary:
      'Southern volcanic plateaus home to master artisan clans, precision metallurgy, and tireless focused execution.',
    affinityAttributes: ['skills', 'productivity'],
    accentHex: '#B45309',
    badgeBg: 'bg-[#FFFBEB]',
    badgeText: 'text-[#B45309]',
  },
];

export const GREYWATCH_MARCH_NODES: AetheriaRegionNode[] = [
  {
    id: 'valewatch',
    name: 'Valewatch',
    kind: 'settlement',
    travelNote: 'Regional Seat · Hub of the March',
    summary:
      'Fortified market town holding House Valemont’s local hall, public court, healer’s house, garrison, and the Vale River crossing.',
    coordinates: { x: 46, y: 54 },
    requirement: {
      label: 'Open to all travelers',
      minResonance: 0,
    },
    dispatch: {
      prompt:
        'Storm damage has strained the march treasury. The Margrave’s steward asks how you would allocate this week’s labor levy.',
      choices: [
        {
          id: 'repair_channels',
          label: 'Repair the irrigation channels',
          outcome:
            'Farmers at Ashcombe cheer the swift repair. River silt clears before planting, raising local standing and earning a surveyor’s stipend.',
          rewardMarks: 12,
          standingDelta: 20,
          codexUnlockId: 'codex_house_valemont',
        },
        {
          id: 'reinforce_patrols',
          label: 'Reinforce the Crown Road patrols',
          outcome:
            'Merchants travel safely from Millhaven again. The garrison captain records your strategic counsel and pays a modest escort fee.',
          rewardMarks: 16,
          standingDelta: 15,
          codexUnlockId: 'codex_house_valemont',
        },
      ],
    },
  },
  {
    id: 'millhaven',
    name: 'Millhaven',
    kind: 'settlement',
    travelNote: 'River Town · Half a day by cart',
    summary:
      'Grain mills, cooperages, granaries, and river barges working in steady rhythm along the Vale River.',
    coordinates: { x: 25, y: 62 },
    requirement: {
      label: 'Reach 50 Aether Resonance (about 1–2 completed habits or tasks)',
      minResonance: 50,
    },
    dispatch: {
      prompt:
        'The master miller’s waterwheel jams twice each morning, halting flour shipments. You spot worn bronze bearings.',
      choices: [
        {
          id: 'guide_apprentices',
          label: 'Draft a preventative maintenance schedule',
          outcome:
            'Consistent morning checks stop the jamming completely. Apprentices adopt your logbook as guild habit.',
          rewardMarks: 18,
          standingDelta: 25,
          codexUnlockId: 'codex_concord_economy',
        },
        {
          id: 'commission_drazh_iron',
          label: 'Order tempered iron parts from a merchant convoy',
          outcome:
            'Expensive up front, yet the wheel turns stronger than ever. The guild master grants you a share in the surplus.',
          rewardMarks: 26,
          standingDelta: 12,
          codexUnlockId: 'codex_concord_economy',
        },
      ],
    },
  },
  {
    id: 'ashcombe',
    name: 'Ashcombe',
    kind: 'settlement',
    travelNote: 'Farming Village · Half a day by cart',
    summary:
      'Freeholders, livestock pens, communal well, village shrine, and a quiet schoolroom keeping records of past harvests.',
    coordinates: { x: 64, y: 68 },
    requirement: {
      label: '2+ active days in real life (any XP or habit log)',
      minResonance: 80,
      minActiveDays: 2,
    },
    dispatch: {
      prompt:
        'Three sheep vanished near the old woodland edge after sunset. Villagers are rattled and trade rumours of restless spirits.',
      choices: [
        {
          id: 'calm_lantern_watch',
          label: 'Organize a calm rotating lantern watch',
          outcome:
            'Discipline replaces panic. On the second night you find a loose ravine fence—and a hungry lynx, not a ghost.',
          rewardMarks: 22,
          standingDelta: 28,
        },
        {
          id: 'audit_fence_lines',
          label: 'Map the broken pasture boundary by daylight',
          outcome:
            'Your clear map exposes weak timber across the eastern ridge, saving the village winter flock before storms arrive.',
          rewardMarks: 20,
          standingDelta: 24,
        },
      ],
    },
  },
  {
    id: 'thornrest',
    name: 'Thornrest',
    kind: 'settlement',
    travelNote: 'Woodland Hamlet · One day by road',
    summary:
      'Foresters, charcoal burners, herbalists, and woodworkers tucked along the narrow Old Timber Road.',
    coordinates: { x: 76, y: 44 },
    requirement: {
      label: 'Log 15+ minutes of real skill practice',
      minResonance: 120,
      minSkillMinutes: 15,
    },
    dispatch: {
      prompt:
        'An elder herbalist offers to share drying techniques for rare silvermoss if you help catalog the hamlet’s timber notes.',
      choices: [
        {
          id: 'catalog_herbs',
          label: 'Methodically index every sample with care',
          outcome:
            'Your patience unlocks notes referencing Aether-touched flora beyond the managed Greywood border.',
          rewardMarks: 28,
          standingDelta: 30,
          codexUnlockId: 'codex_aether_laws',
        },
        {
          id: 'escort_timber_cart',
          label: 'Walk the Old Timber Road to verify cart safety',
          outcome:
            'You clear fallen oak boughs and spot boot tracks heading toward the restricted Rootbound Hollow.',
          rewardMarks: 24,
          standingDelta: 26,
          codexUnlockId: 'codex_aether_laws',
        },
      ],
    },
  },
  {
    id: 'old_northwatch',
    name: 'Old Northwatch Ruin',
    kind: 'exploration',
    travelNote: 'Frontier Ruin · Watch Hills',
    summary:
      'Earlier stone watch post overlooking the Crown Road, tied to missing patrols and weathered boundary inscriptions.',
    coordinates: { x: 42, y: 24 },
    requirement: {
      label: 'Build a 3-day real streak (or 250 Resonance)',
      minResonance: 200,
      minStreak: 3,
    },
    dispatch: {
      prompt:
        'Beneath moss-covered flagstones lies a dry signal locker containing two waxed packets: one bearing House Valemont’s old cipher, the other an unsealed patrol log.',
      choices: [
        {
          id: 'return_to_hall',
          label: 'Deliver both packets untouched to Valewatch',
          outcome:
            'Your integrity earns formal commendation in House Valemont’s archive and opens a sealed lore record on the Veilfall.',
          rewardMarks: 40,
          standingDelta: 40,
          codexUnlockId: 'codex_veilfall',
        },
        {
          id: 'copy_boundary_map',
          label: 'Transcribe the weathered ridge map before delivering',
          outcome:
            'The copied contour lines reveal an older high road bypassing the storm-damaged ravines.',
          rewardMarks: 35,
          standingDelta: 32,
          codexUnlockId: 'codex_veilfall',
        },
      ],
    },
  },
  {
    id: 'flooded_vault',
    name: 'Flooded Survey Vault',
    kind: 'exploration',
    travelNote: 'Submerged Archive · Vale River Bend',
    summary:
      'Storm-damaged stone vault preserving original Aurelian boundary records and ancient irrigation blueprints.',
    coordinates: { x: 20, y: 36 },
    requirement: {
      label: 'Log 60+ minutes of real skill practice & 300 Resonance',
      minResonance: 300,
      minSkillMinutes: 60,
    },
    dispatch: {
      prompt:
        'Cold river water laps at the second shelf. Brass cylinders hold parchment plans that will crumble if pulled carelessly.',
      choices: [
        {
          id: 'preserve_blueprints',
          label: 'Dry and preserve the irrigation blueprints slowly',
          outcome:
            'The recovered sluice design saves Millhaven and Valewatch months of guesswork, earning significant Concord Marks.',
          rewardMarks: 55,
          standingDelta: 45,
          codexUnlockId: 'codex_veilscar',
        },
        {
          id: 'recover_ciphers',
          label: 'Secure the stone-cased royal charter ledger first',
          outcome:
            'Aurelia’s archivist honors your foresight; buried margins hint at disturbances far up in the Veil-scar.',
          rewardMarks: 50,
          standingDelta: 48,
          codexUnlockId: 'codex_veilscar',
        },
      ],
    },
  },
  {
    id: 'veil_scar',
    name: 'The Veil-scar',
    kind: 'restricted',
    travelNote: 'Restricted Highlands · Beyond Northwatch',
    summary:
      'High rocky plateau reporting strange weather shifts and minor Aether distortions. Not an open portal—entry demands steady preparation.',
    coordinates: { x: 74, y: 20 },
    requirement: {
      label: 'Reach Apprentice Tier (180+ Res) & 5-day streak',
      minResonance: 450,
      minStreak: 5,
    },
  },
];

export const AETHERIA_CODEX: AetheriaCodexEntry[] = [
  {
    id: 'codex_five_kingdoms',
    category: 'kingdoms',
    title: 'The Five Sovereign Kingdoms',
    status: 'Established',
    summary:
      'Aurelia, Veyrhold, Sylvaran, Thalassar, and Drazhkar balance charter law, martial orders, verdant pacts, maritime trade, and volcanic forgecraft across the known continent.',
    unlockRequirementLabel: 'Available immediately',
    minResonance: 0,
  },
  {
    id: 'codex_house_valemont',
    category: 'people',
    title: 'House Valemont & Cayn Valemont',
    status: 'Provisional',
    summary:
      'House Valemont holds the Greywatch March charter from Valewatch. Cayn Valemont—heir of the March—retains memories of another life yet must still earn every discipline, law, and technique through steady study.',
    unlockRequirementLabel: 'Complete Valewatch dispatch or reach 200 Resonance',
    minResonance: 200,
    requiresNodeId: 'valewatch',
  },
  {
    id: 'codex_concord_economy',
    category: 'economy',
    title: 'The Concord Economy (Crowns, Marks & Bits)',
    status: 'Established',
    summary:
      '1 Crown (Cr) = 100 silver Marks (M) = 10,000 copper Bits. A simple street meal costs 2–5 Bits; a skilled artisan earns 1–3 Marks daily; a quality sword runs 1–5 Crowns.',
    unlockRequirementLabel: 'Complete Millhaven dispatch or reach 350 Resonance',
    minResonance: 350,
    requiresNodeId: 'millhaven',
  },
  {
    id: 'codex_aether_laws',
    category: 'magic',
    title: 'Three Laws of Aether Magic',
    status: 'Established',
    summary:
      'Every casting requires Source (energy or prepared focus), Form (knowledge, technique, or affinity), and Cost/Limit (fatigue, materials, time, or consequence). No shortcut bypasses mastery.',
    unlockRequirementLabel: 'Complete Thornrest dispatch or reach 500 Resonance & 45m skill practice',
    minResonance: 500,
    minSkillMinutes: 45,
    requiresNodeId: 'thornrest',
  },
  {
    id: 'codex_veilfall',
    category: 'history',
    title: 'The Ancient Veilfall',
    status: 'Secret',
    summary:
      'Long ago, the Veilfall fractured boundaries between realms, altering Aether currents and leaving unstable ruins. Official histories, temples, and memory-keepers preserve conflicting accounts of its true cause.',
    unlockRequirementLabel: 'Complete Old Northwatch Ruin dispatch or 5-day streak & 750 Resonance',
    minResonance: 750,
    minStreak: 5,
    requiresNodeId: 'old_northwatch',
  },
  {
    id: 'codex_veilscar',
    category: 'history',
    title: 'Disturbances of the Veil-scar',
    status: 'Rumour',
    summary:
      'Patrol reports describe compass needles trembling and cold mist rising upward near the restricted Watch Hills ridge. Scholars debate whether old Veilfall fractures remain quietly active.',
    unlockRequirementLabel: 'Complete Flooded Survey Vault or 120m skill practice & 1,000 Resonance',
    minResonance: 1000,
    minSkillMinutes: 120,
    requiresNodeId: 'flooded_vault',
  },
];
