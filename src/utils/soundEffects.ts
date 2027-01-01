import {
  getSoundEffectsEnabled,
  getSoundThemePreset,
  type SoundThemePreset,
} from './localPreferences';

let audioCtx: AudioContext | null = null;

export const SOUND_THEME_OPTIONS: Array<{
  id: SoundThemePreset;
  label: string;
  description: string;
}> = [
  {
    id: 'retro_chime',
    label: 'Retro Chime',
    description: 'Crisp classic two-step chime and upbeat rising arpeggio.',
  },
  {
    id: 'soft_ambient',
    label: 'Soft Ambient',
    description: 'Warm, mellow harmonic tones with a gentle fade.',
  },
  {
    id: 'zen_bell',
    label: 'Zen Bell',
    description: 'Resonant bell shimmer with a calm, lingering decay.',
  },
];

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!audioCtx || audioCtx.state === 'closed') {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume().catch(() => {
        // Autoplay restriction — safely ignore
      });
    }
    return audioCtx;
  } catch {
    return null;
  }
}

interface ToneSpec {
  frequency: number;
  startOffset: number;
  duration: number;
  peakGain: number;
  type?: OscillatorType;
  overtoneType?: OscillatorType;
  overtoneRatio?: number;
  overtoneGain?: number;
  attack?: number;
}

interface ThemeRecipe {
  filterFreq: number;
  filterQ: number;
  habitTones: ToneSpec[];
  levelUpTones: ToneSpec[];
}

const THEME_RECIPES: Record<SoundThemePreset, ThemeRecipe> = {
  soft_ambient: {
    filterFreq: 2200,
    filterQ: 0.7,
    habitTones: [
      { frequency: 523.25, startOffset: 0, duration: 0.24, peakGain: 0.085, type: 'sine', overtoneRatio: 2, overtoneGain: 0.16 },
      { frequency: 783.99, startOffset: 0.085, duration: 0.38, peakGain: 0.075, type: 'sine', overtoneRatio: 2, overtoneGain: 0.14 },
    ],
    levelUpTones: [
      { frequency: 523.25, startOffset: 0, duration: 0.42, peakGain: 0.07, type: 'sine', overtoneRatio: 2, overtoneGain: 0.15 },
      { frequency: 659.25, startOffset: 0.08, duration: 0.46, peakGain: 0.07, type: 'sine', overtoneRatio: 2, overtoneGain: 0.15 },
      { frequency: 783.99, startOffset: 0.16, duration: 0.52, peakGain: 0.075, type: 'sine', overtoneRatio: 2, overtoneGain: 0.15 },
      { frequency: 1046.5, startOffset: 0.25, duration: 0.68, peakGain: 0.08, type: 'sine', overtoneRatio: 2, overtoneGain: 0.12 },
    ],
  },
  retro_chime: {
    filterFreq: 3400,
    filterQ: 1.1,
    habitTones: [
      { frequency: 659.25, startOffset: 0, duration: 0.1, peakGain: 0.055, type: 'square', overtoneType: 'triangle', overtoneRatio: 1, overtoneGain: 0.4, attack: 0.008 },
      { frequency: 987.77, startOffset: 0.075, duration: 0.19, peakGain: 0.06, type: 'square', overtoneType: 'triangle', overtoneRatio: 1, overtoneGain: 0.45, attack: 0.008 },
    ],
    levelUpTones: [
      { frequency: 523.25, startOffset: 0, duration: 0.11, peakGain: 0.05, type: 'square', overtoneType: 'triangle', overtoneRatio: 1, overtoneGain: 0.35, attack: 0.008 },
      { frequency: 659.25, startOffset: 0.075, duration: 0.11, peakGain: 0.05, type: 'square', overtoneType: 'triangle', overtoneRatio: 1, overtoneGain: 0.35, attack: 0.008 },
      { frequency: 783.99, startOffset: 0.15, duration: 0.12, peakGain: 0.055, type: 'square', overtoneType: 'triangle', overtoneRatio: 1, overtoneGain: 0.35, attack: 0.008 },
      { frequency: 1046.5, startOffset: 0.23, duration: 0.28, peakGain: 0.062, type: 'square', overtoneType: 'triangle', overtoneRatio: 1, overtoneGain: 0.4, attack: 0.008 },
    ],
  },
  zen_bell: {
    filterFreq: 1900,
    filterQ: 0.85,
    habitTones: [
      { frequency: 587.33, startOffset: 0, duration: 0.78, peakGain: 0.085, type: 'sine', overtoneType: 'sine', overtoneRatio: 2.756, overtoneGain: 0.2, attack: 0.006 },
      { frequency: 1174.66, startOffset: 0.004, duration: 0.42, peakGain: 0.025, type: 'sine', overtoneType: 'sine', overtoneRatio: 1.5, overtoneGain: 0.15, attack: 0.006 },
    ],
    levelUpTones: [
      { frequency: 587.33, startOffset: 0, duration: 0.92, peakGain: 0.075, type: 'sine', overtoneType: 'sine', overtoneRatio: 2.756, overtoneGain: 0.18, attack: 0.008 },
      { frequency: 880.0, startOffset: 0.14, duration: 1.0, peakGain: 0.068, type: 'sine', overtoneType: 'sine', overtoneRatio: 2.756, overtoneGain: 0.16, attack: 0.008 },
      { frequency: 1174.66, startOffset: 0.3, duration: 1.25, peakGain: 0.06, type: 'sine', overtoneType: 'sine', overtoneRatio: 2.0, overtoneGain: 0.14, attack: 0.01 },
    ],
  },
};

function scheduleTone(ctx: AudioContext, masterGain: GainNode, tone: ToneSpec): void {
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const env = ctx.createGain();
  const harmonicGain = ctx.createGain();

  const start = ctx.currentTime + tone.startOffset;
  const end = start + tone.duration;
  const attack = tone.attack ?? Math.min(0.025, tone.duration * 0.2);

  osc.type = tone.type ?? 'sine';
  osc.frequency.setValueAtTime(tone.frequency, start);

  harmonic.type = tone.overtoneType ?? 'triangle';
  harmonic.frequency.setValueAtTime(tone.frequency * (tone.overtoneRatio ?? 2), start);
  harmonicGain.gain.setValueAtTime(tone.overtoneGain ?? 0.15, start);

  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(tone.peakGain, start + attack);
  env.gain.exponentialRampToValueAtTime(0.0001, end);

  osc.connect(env);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(env);
  env.connect(masterGain);

  osc.start(start);
  harmonic.start(start);
  osc.stop(end + 0.03);
  harmonic.stop(end + 0.03);
}

function playRecipe(kind: 'habit' | 'level_up', options?: { force?: boolean; preset?: SoundThemePreset }): void {
  if (!options?.force && !getSoundEffectsEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const preset = options?.preset ?? getSoundThemePreset();
  const recipe = THEME_RECIPES[preset] ?? THEME_RECIPES.soft_ambient;
  const tones = kind === 'level_up' ? recipe.levelUpTones : recipe.habitTones;

  try {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(recipe.filterFreq, ctx.currentTime);
    filter.Q.setValueAtTime(recipe.filterQ, ctx.currentTime);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.9, ctx.currentTime);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    const routedGain = ctx.createGain();
    routedGain.gain.setValueAtTime(1, ctx.currentTime);
    routedGain.connect(filter);

    for (const tone of tones) {
      scheduleTone(ctx, routedGain, tone);
    }
  } catch {
    // Ignore audio synthesis failures on restricted devices
  }
}

/**
 * Plays the selected audio theme's habit completion cue.
 */
export function playHabitCompleteChime(options?: { force?: boolean; preset?: SoundThemePreset }): void {
  playRecipe('habit', options);
}

/**
 * Plays the selected audio theme's gentle level-up cue.
 */
export function playLevelUpChord(options?: { force?: boolean; preset?: SoundThemePreset }): void {
  playRecipe('level_up', options);
}
