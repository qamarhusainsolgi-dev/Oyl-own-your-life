import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Pause, Play, RotateCcw, Timer } from 'lucide-react';
import { Button, Input, Select, Surface } from './UI';
import { triggerLightHaptic } from '../platform/nativeBridge';
import { playHabitCompleteChime } from '../utils/soundEffects';
import type { SkillItem } from '../types/evolve';

const DURATION_PRESETS = [15, 25, 45, 60] as const;

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface FocusPracticeTimerProps {
  skills: SkillItem[];
  onLogPractice: (skillId: string, minutes: number) => void;
  initialSkillId?: string;
}

export const FocusPracticeTimer: React.FC<FocusPracticeTimerProps> = ({
  skills,
  onLogPractice,
  initialSkillId,
}) => {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    () => initialSkillId ?? skills[0]?.id ?? ''
  );
  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [customDraft, setCustomDraft] = useState<string>('');
  const [remainingSeconds, setRemainingSeconds] = useState<number>(25 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [started, setStarted] = useState<boolean>(false);
  const [lastLogged, setLastLogged] = useState<{ skillName: string; minutes: number } | null>(null);

  const originalTitleRef = useRef<string>('');

  // Keep selected skill valid when skills list updates
  useEffect(() => {
    if (skills.length === 0) {
      setSelectedSkillId('');
      setRunning(false);
      return;
    }
    if (!skills.some((s) => s.id === selectedSkillId)) {
      setSelectedSkillId(initialSkillId && skills.some((s) => s.id === initialSkillId) ? initialSkillId : skills[0].id);
    }
  }, [skills, selectedSkillId, initialSkillId]);

  const activeSkill = useMemo(
    () => skills.find((s) => s.id === selectedSkillId) ?? skills[0] ?? null,
    [skills, selectedSkillId]
  );

  const totalSeconds = Math.max(60, durationMinutes * 60);
  const elapsedSeconds = Math.max(0, totalSeconds - remainingSeconds);
  const progress = Math.min(1, Math.max(0, elapsedSeconds / totalSeconds));

  const ringSize = 140;
  const strokeWidth = 8;
  const radius = (ringSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const finishSession = (minutesToLog: number) => {
    if (!activeSkill || minutesToLog < 1) return;
    setRunning(false);
    setStarted(false);
    setRemainingSeconds(durationMinutes * 60);
    onLogPractice(activeSkill.id, minutesToLog);
    setLastLogged({ skillName: activeSkill.name, minutes: minutesToLog });
    playHabitCompleteChime();
    triggerLightHaptic(20);
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  // Trigger completion cleanly when countdown hits zero
  useEffect(() => {
    if (running && remainingSeconds === 0) {
      finishSession(durationMinutes);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, remainingSeconds, durationMinutes]);

  // Briefly mirror running clock in document title and restore on pause/unmount
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (running) {
      if (!originalTitleRef.current) {
        originalTitleRef.current = document.title;
      }
      document.title = `${formatClock(remainingSeconds)} · ${activeSkill?.name ?? 'Focus'} — OYL`;
    } else if (originalTitleRef.current) {
      document.title = originalTitleRef.current;
      originalTitleRef.current = '';
    }
  }, [running, remainingSeconds, activeSkill?.name]);

  useEffect(() => {
    return () => {
      if (typeof document !== 'undefined' && originalTitleRef.current) {
        document.title = originalTitleRef.current;
        originalTitleRef.current = '';
      }
    };
  }, []);

  const applyDuration = (mins: number) => {
    const safe = Math.min(180, Math.max(1, Math.round(mins)));
    setRunning(false);
    setStarted(false);
    setDurationMinutes(safe);
    setRemainingSeconds(safe * 60);
    setLastLogged(null);
  };

  const handleStartPause = () => {
    if (!activeSkill) return;
    setLastLogged(null);
    if (!started) {
      setStarted(true);
    }
    setRunning((prev) => !prev);
  };

  const handleReset = () => {
    setRunning(false);
    setStarted(false);
    setRemainingSeconds(durationMinutes * 60);
    setLastLogged(null);
  };

  const handleCompleteEarly = () => {
    const loggedMins = Math.max(1, Math.round(elapsedSeconds / 60));
    finishSession(loggedMins);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(customDraft);
    if (!Number.isFinite(parsed) || parsed < 1) return;
    applyDuration(parsed);
    setCustomDraft('');
  };

  if (skills.length === 0) {
    return (
      <Surface className="p-5 flex items-start gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCEEEF] text-[#C92F3A]">
          <Timer className="w-5 h-5" />
        </span>
        <div className="space-y-1">
          <h2 className="text-sm font-semibold text-[#111111]">Focus Practice Timer</h2>
          <p className="text-xs text-[#6B7280] leading-relaxed">
            Add your first skill below to launch timed deliberate-practice sessions that automatically
            award XP, grow your skill stats, and charge Aether Resonance.
          </p>
        </div>
      </Surface>
    );
  }

  return (
    <Surface className="p-5 sm:p-6">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* SVG Progress Ring */}
        <div
          className="relative flex items-center justify-center shrink-0"
          style={{ width: ringSize, height: ringSize }}
          role="timer"
          aria-live="off"
          aria-label={`Practice timer ${formatClock(remainingSeconds)} remaining`}
        >
          <svg width={ringSize} height={ringSize} className="-rotate-90" aria-hidden="true">
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="#E5484D"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-300 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="font-mono text-2xl font-semibold tabular-nums text-[#111111]">
              {formatClock(remainingSeconds)}
            </span>
            <span className="text-[11px] text-[#6B7280] mt-0.5">
              {running ? 'Focusing' : started ? 'Paused' : `${durationMinutes}m block`}
            </span>
          </div>
        </div>

        {/* Controls & Skill Picker */}
        <div className="flex-1 w-full min-w-0 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="space-y-0.5">
              <h2 className="text-base font-semibold text-[#111111]">Focus Practice Timer</h2>
              <p className="text-xs text-[#6B7280]">
                Verified deliberate practice awards XP and boosts Aether Resonance.
              </p>
            </div>
            {activeSkill && (
              <div className="flex items-center gap-2 shrink-0 flex-wrap">
                <span className="rounded-lg bg-[#F5F3FF] border border-[#DDD6FE] px-2 py-0.5 text-[11px] font-mono font-semibold tabular-nums text-[#6D28D9]">
                  +{Math.round(durationMinutes * 1.5)} Resonance
                </span>
                <span className="text-xs font-mono tabular-nums text-[#686B7B]">
                  {activeSkill.practiceMinutes}m logged
                </span>
              </div>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="focus-skill-select" className="block text-xs text-[#6B7280] mb-1">
                Active skill
              </label>
              <Select
                id="focus-skill-select"
                value={selectedSkillId}
                disabled={running}
                onChange={(e) => {
                  setSelectedSkillId(e.target.value);
                  setLastLogged(null);
                }}
                className="min-h-[44px]"
              >
                {skills.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.category})
                  </option>
                ))}
              </Select>
            </div>

            <div>
              <span className="block text-xs text-[#6B7280] mb-1">Session length</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {DURATION_PRESETS.map((mins) => {
                  const active = durationMinutes === mins;
                  return (
                    <button
                      key={mins}
                      type="button"
                      disabled={running}
                      onClick={() => applyDuration(mins)}
                      className={`min-h-[44px] min-w-[48px] px-2.5 rounded-lg border font-mono text-xs font-medium tabular-nums transition-colors disabled:opacity-50 ${
                        active
                          ? 'border-[#E5484D] bg-[#FCEEEF] text-[#C92F3A]'
                          : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:text-[#111111]'
                      }`}
                    >
                      {mins}m
                    </button>
                  );
                })}
                <form onSubmit={handleCustomSubmit} className="flex items-center gap-1">
                  <Input
                    type="number"
                    min={1}
                    max={180}
                    disabled={running}
                    value={customDraft}
                    onChange={(e) => setCustomDraft(e.target.value)}
                    placeholder="Min"
                    aria-label="Custom practice minutes"
                    className="w-16 min-h-[44px] text-xs font-mono tabular-nums px-2"
                  />
                </form>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <Button
              size="sm"
              onClick={handleStartPause}
              className="min-h-[44px] px-5 whitespace-nowrap"
            >
              {running ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  {started ? 'Resume' : 'Start Focus'}
                </>
              )}
            </Button>

            {started && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleCompleteEarly}
                className="min-h-[44px] whitespace-nowrap"
              >
                <Check className="w-4 h-4" />
                Finish & Log ({Math.max(1, Math.round(elapsedSeconds / 60))}m)
              </Button>
            )}

            {(started || remainingSeconds !== durationMinutes * 60) && (
              <Button
                size="sm"
                variant="ghost"
                onClick={handleReset}
                className="min-h-[44px] whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </Button>
            )}
          </div>

          {lastLogged && (
            <p className="text-xs font-medium text-[#047857] pt-1" role="status">
              Logged {lastLogged.minutes} min of {lastLogged.skillName} — XP earned and Aether
              Resonance updated.
            </p>
          )}
        </div>
      </div>
    </Surface>
  );
};
