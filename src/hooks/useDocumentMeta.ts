import { useEffect } from 'react';
import type { NavSection } from '../types/evolve';

const BASE_TITLE = 'OYL — Own Your Life | Local-First Life OS & Habit Tracker';
const BASE_DESCRIPTION =
  'Build lasting habits, track goals, earn transparent XP, and protect streaks with OYL — a private, offline-first personal life OS. Free to start.';

const SECTION_SEO: Record<NavSection, { title: string; description: string }> = {
  dashboard: {
    title: BASE_TITLE,
    description: BASE_DESCRIPTION,
  },
  explore: {
    title: 'Explore Modules — OYL | Own Your Life',
    description:
      'Browse, search, and pin personal growth modules inside OYL including habits, goals, quests, fitness, learning, finance, and reflection.',
  },
  planner: {
    title: 'Daily Planner — OYL | Own Your Life',
    description:
      'Organize daily tasks, priority time blocks, and focused execution offline inside your private OYL workspace.',
  },
  habits: {
    title: 'Daily Habits & Streak Protection — OYL',
    description:
      'Check off daily habits, visualize active streaks, and protect consistency with Streak Freeze items — zero accounts, 100% private.',
  },
  goals: {
    title: 'Goals & Milestones — OYL | Own Your Life',
    description:
      'Break long-term ambitions into clear milestones with honest progress tracking and fair XP rewards inside OYL.',
  },
  missions: {
    title: 'Daily Quests & Challenges — OYL',
    description:
      'Complete focused quests and challenges to earn transparent XP and reinforce consistent personal growth.',
  },
  attributes: {
    title: 'Progress & Achievements — OYL | Own Your Life',
    description:
      'Review your level, earned achievements, attribute balance, and append-only XP history privately on your device.',
  },
  learning: {
    title: 'Learning Tracker — OYL | Own Your Life',
    description:
      'Track books, courses, study sessions, and learning notes inside your local-first OYL workspace.',
  },
  fitness: {
    title: 'Fitness & Movement Log — OYL | Own Your Life',
    description:
      'Log workouts, movement routines, and physical progress offline with private on-device storage.',
  },
  skills: {
    title: 'Skills & Mastery — OYL | Own Your Life',
    description:
      'Develop practical skills with focused practice logs and clear milestone tracking inside OYL.',
  },
  finance: {
    title: 'Personal Finance Tracker — OYL | Own Your Life',
    description:
      'Track income, expenses, budgets, and savings goals privately on your own device without cloud syncing.',
  },
  mental: {
    title: 'Mind & Reflection — OYL | Own Your Life',
    description:
      'Capture daily mood check-ins, gratitude notes, and social reflections in complete local-first privacy.',
  },
  analytics: {
    title: 'Analytics & Weekly Insights — OYL',
    description:
      'Inspect completion rates, habit streaks, and growth trends generated locally from your own activity.',
  },
  aetheria: {
    title: 'Aetheria — Greywatch March | OYL',
    description:
      'Explore Greywatch March, unlock branching field dispatches through real-world consistency, pledge to one of five kingdoms, and collect canon lore.',
  },
  guide: {
    title: 'Guide & Help — OYL | Own Your Life',
    description:
      'Learn how OYL works: transparent XP, Streak Freeze protection, local backups, and offline-first privacy.',
  },
  mentor: {
    title: 'Self-Guided Reflection — OYL | Own Your Life',
    description:
      'Work through structured offline prompts for clarity, weekly reviews, and intentional decision making.',
  },
  profile: {
    title: 'Profile, Theme & Backup — OYL | Own Your Life',
    description:
      'Customize Light, Dark, or System themes, sound cues, install OYL as an app, and export or restore private JSON backups.',
  },
  admin: {
    title: 'Admin Console — OYL | Own Your Life',
    description:
      'Restricted administration console for managing roles, Aetheria News, eligibility rules, feature flags, and audit logs.',
  },
};

function setMetaTag(selector: string, attribute: 'content' | 'href', value: string) {
  const el = document.querySelector(selector);
  if (el) {
    el.setAttribute(attribute, value);
  }
}

export function useDocumentMeta(section: NavSection) {
  useEffect(() => {
    const meta = SECTION_SEO[section] ?? SECTION_SEO.dashboard;
    document.title = meta.title;

    setMetaTag('meta[name="description"]', 'content', meta.description);
    setMetaTag('meta[property="og:title"]', 'content', meta.title);
    setMetaTag('meta[property="og:description"]', 'content', meta.description);
    setMetaTag('meta[name="twitter:title"]', 'content', meta.title);
    setMetaTag('meta[name="twitter:description"]', 'content', meta.description);

    // Dynamically keep canonical URL and og:url aligned with the active origin/path
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    setMetaTag('link[rel="canonical"]', 'href', canonicalUrl);
    setMetaTag('meta[property="og:url"]', 'content', canonicalUrl);
  }, [section]);
}
