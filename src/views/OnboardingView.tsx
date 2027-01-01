import React, { useState } from 'react';
import { ArrowRight, Check, Compass } from 'lucide-react';
import { Button, Input, Surface } from '../components/UI';
import { OylLogoMark, OylWordmark } from '../components/OylBrand';
import { AvatarPickerModal } from '../components/AvatarPickerModal';
import { FormField, ProfileAvatar } from '../components/DesignSystem';
import { useEvolve } from '../context/EvolveContext';
import { MEDIA_ASSETS } from '../data/docsContent';
import { ATTRIBUTE_DEFINITIONS } from '../engine/progression';
import type { AttributeKey } from '../types/evolve';

export const OnboardingView: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const { data, completeOnboarding, addHabit, addGoal } = useEvolve();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [displayName, setDisplayName] = useState(
    data.preferences.displayName === 'Operator' ? '' : data.preferences.displayName
  );
  const [nameError, setNameError] = useState('');
  const [motto, setMotto] = useState(data.preferences.motto);
  const [avatarDataUrl, setAvatarDataUrl] = useState<string | undefined>(
    data.preferences.avatarDataUrl
  );
  const [avatarPreset, setAvatarPreset] = useState<string | undefined>(
    data.preferences.avatarPreset
  );
  const [avatarModalOpen, setAvatarModalOpen] = useState(false);
  const [selectedAreas, setSelectedAreas] = useState<AttributeKey[]>(
    data.preferences.selectedLifeAreas && data.preferences.selectedLifeAreas.length > 0
      ? data.preferences.selectedLifeAreas
      : ['discipline', 'knowledge', 'physical_fitness', 'productivity']
  );
  const [starterHabit, setStarterHabit] = useState('Read 20 minutes daily');
  const [starterGoal, setStarterGoal] = useState('');

  const toggleArea = (key: AttributeKey) => {
    setSelectedAreas((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleNextFromProfile = () => {
    if (displayName.trim().length > 40) {
      setNameError('Display name must be 40 characters or fewer.');
      return;
    }
    setNameError('');
    setStep(3);
  };

  const handleFinish = () => {
    const cleanName = displayName.trim() || 'Operator';
    if (starterHabit.trim()) {
      addHabit({
        title: starterHabit.trim(),
        category: 'Daily Foundation',
        attributeKey: selectedAreas[0] ?? 'discipline',
        xpReward: 20,
        targetDaysPerWeek: 5,
        trackingMode: 'completion',
      });
    }
    if (starterGoal.trim()) {
      addGoal({
        title: starterGoal.trim(),
        description: 'Created during first-run setup.',
        timeframe: 'monthly',
        category: 'Personal',
        targetDate: '',
        milestones: [],
      });
    }
    completeOnboarding({
      displayName: cleanName,
      motto: motto.trim() || 'Dream Bigger, Grow Stronger',
      selectedLifeAreas: selectedAreas.length > 0 ? selectedAreas : ['discipline', 'productivity'],
      avatarInitial: cleanName.slice(0, 1).toUpperCase(),
      avatarDataUrl,
      avatarPreset,
    });
    onDone();
  };

  if (step === 1) {
    return (
      <div className="min-h-[100dvh] bg-[#0D0D10] text-white relative flex flex-col justify-between overflow-hidden">
        <img
          src={MEDIA_ASSETS.greywatchBanner}
          alt="Distant citadel overlooking a misty mountain valley representing the world of OYL"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-[#0D0D10]"
          aria-hidden="true"
        />

        <header className="relative z-10 w-full max-w-6xl mx-auto px-5 sm:px-8 pt-6 flex items-center justify-between gap-4 pt-safe">
          <OylWordmark markSize={28} dark showTagline />
        </header>

        <main className="relative z-10 w-full max-w-xl mx-auto px-5 sm:px-8 pb-10 pt-16 text-center space-y-6 pb-safe">
          <div className="mx-auto flex justify-center">
            <OylLogoMark size={52} />
          </div>
          <div className="space-y-2.5">
            <h1 className="font-fantasy text-3xl sm:text-5xl font-semibold tracking-tight text-white">
              Welcome to OYL
            </h1>
            <p className="text-sm font-medium text-white/85">Own Your Life</p>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-md mx-auto pt-1">
              Plan, grow and level up in your real-life journey. Habits, goals, streaks, and
              transparent XP — privately on your device.
            </p>
          </div>

          <div className="space-y-3 pt-2 max-w-xs mx-auto">
            <Button onClick={() => setStep(2)} size="lg" className="w-full rounded-full">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 pt-1" aria-label="Step 1 of 3">
            <span className="h-1.5 w-6 rounded-full bg-[#E5484D]" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/35" />
          </div>

          <p className="text-[11px] text-white/60">
            Offline-first · Private on-device · Zero penalty on missed days
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#FAFAFA] text-[#111111] flex flex-col">
      <header className="w-full max-w-3xl mx-auto px-5 sm:px-6 pt-5 pb-3 flex items-center justify-between gap-4 pt-safe">
        <OylWordmark markSize={24} />
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono tabular-nums text-[#686B7B] whitespace-nowrap">
            Step {step} of 3
          </span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-xl mx-auto px-5 sm:px-6 py-6 flex flex-col justify-center pb-safe">
        {step === 2 && (
          <div className="space-y-6 oyl-fade-up">
            <div className="text-center space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                Create Your Profile
              </h2>
              <p className="text-sm text-[#6B7280]">
                Let&apos;s set up your character. Everything stays private and editable later.
              </p>
            </div>

            <Surface className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAvatarModalOpen(true)}
                  aria-label="Choose profile photo or avatar"
                  className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5484D] focus-visible:ring-offset-2"
                >
                  <ProfileAvatar
                    name={displayName || 'O'}
                    avatarDataUrl={avatarDataUrl}
                    avatarPreset={avatarPreset}
                    size="xl"
                    accentRing
                    editable
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setAvatarModalOpen(true)}
                  className="min-h-[36px] px-2 text-xs font-medium text-[#C92F3A] hover:underline"
                >
                  {avatarDataUrl || avatarPreset ? 'Change photo' : 'Upload photo or choose style'}
                </button>
              </div>

              <FormField
                label="Character Name"
                hint="Leave blank to use Operator."
                error={nameError}
              >
                <Input
                  placeholder="Enter your name"
                  value={displayName}
                  maxLength={44}
                  onChange={(e) => {
                    setDisplayName(e.target.value);
                    if (nameError) setNameError('');
                  }}
                />
              </FormField>

              <FormField label="Your Motto">
                <Input
                  placeholder="Dream Bigger, Grow Stronger"
                  value={motto}
                  onChange={(e) => setMotto(e.target.value)}
                />
              </FormField>

              <div className="space-y-2">
                <p className="text-xs font-medium text-[#111111]">Focus life areas</p>
                <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                  {ATTRIBUTE_DEFINITIONS.map((attr) => {
                    const active = selectedAreas.includes(attr.key);
                    return (
                      <button
                        key={attr.key}
                        type="button"
                        onClick={() => toggleArea(attr.key)}
                        className={`min-h-[40px] flex items-center justify-between gap-1.5 rounded-lg border px-2.5 sm:px-3.5 py-2 text-left text-[11px] sm:text-xs font-medium transition-colors ${
                          active
                            ? 'border-[#E5484D] bg-[#FCEEEF] text-[#111111]'
                            : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:bg-[#F3F4F6]'
                        }`}
                      >
                        <span className="truncate">{attr.name}</span>
                        {active && <Check className="w-3.5 h-3.5 text-[#C92F3A] shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Surface>

            <div className="flex items-center justify-center gap-2" aria-label="Step 2 of 3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" />
              <span className="h-1.5 w-6 rounded-full bg-[#E5484D]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button onClick={handleNextFromProfile}>
                Continue
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 oyl-fade-up">
            <div className="text-center space-y-3">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCEEEF] text-[#C92F3A] ring-8 ring-[#FCEEEF]/50">
                <Compass className="w-8 h-8" />
              </div>
              <div className="space-y-1.5">
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                  Start Your Journey
                </h2>
                <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                  Create your first goal, build steady habits and earn XP. Leave either blank to
                  start fresh.
                </p>
              </div>
            </div>

            <Surface className="p-5 sm:p-6 space-y-5">
              <FormField
                label="First daily habit (optional)"
                hint="Awards +20 XP each day you check it off. Never penalized if skipped."
              >
                <Input
                  placeholder="e.g., Read 20 minutes daily"
                  value={starterHabit}
                  onChange={(e) => setStarterHabit(e.target.value)}
                />
              </FormField>

              <FormField label="First personal goal (optional)">
                <Input
                  placeholder="e.g., Build a steady evening routine"
                  value={starterGoal}
                  onChange={(e) => setStarterGoal(e.target.value)}
                />
              </FormField>
            </Surface>

            <div className="flex items-center justify-center gap-2" aria-label="Step 3 of 3">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#D1D5DB]" />
              <span className="h-1.5 w-6 rounded-full bg-[#E5484D]" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" onClick={() => setStep(2)}>
                Back
              </Button>
              <Button onClick={handleFinish}>
                Let&apos;s Go
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </main>

      <AvatarPickerModal
        open={avatarModalOpen}
        onClose={() => setAvatarModalOpen(false)}
        displayName={displayName || 'O'}
        avatarDataUrl={avatarDataUrl}
        avatarPreset={avatarPreset}
        onChange={({ avatarDataUrl: nextImg, avatarPreset: nextPreset }) => {
          setAvatarDataUrl(nextImg);
          setAvatarPreset(nextPreset);
        }}
      />
    </div>
  );
};
