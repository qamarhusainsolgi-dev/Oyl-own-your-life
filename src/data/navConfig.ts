import type React from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CalendarDays,
  Compass,
  Dumbbell,
  FileText,
  Flag,
  Home,
  LayoutGrid,
  Library,
  MessageSquareText,
  Repeat,
  ScrollText,
  ShieldCheck,
  User,
  Wallet,
  Wrench,
} from 'lucide-react';
import type { NavSection } from '../types/evolve';

export interface NavItemMeta {
  id: NavSection;
  label: string;
  shortLabel: string;
  Icon: React.FC<{ className?: string }>;
}

/**
 * Single authoritative source of truth for OYL navigation labels and icons.
 * Every section uses a unique, unmistakable Lucide icon at uniform stroke weight.
 */
export const NAV_META: Record<NavSection, NavItemMeta> = {
  dashboard: { id: 'dashboard', label: 'Home', shortLabel: 'Home', Icon: Home },
  explore: { id: 'explore', label: 'Explore', shortLabel: 'Explore', Icon: LayoutGrid },
  planner: { id: 'planner', label: 'Daily Planner', shortLabel: 'Planner', Icon: CalendarDays },
  habits: { id: 'habits', label: 'Habits', shortLabel: 'Habits', Icon: Repeat },
  goals: { id: 'goals', label: 'Goals', shortLabel: 'Goals', Icon: Flag },
  missions: { id: 'missions', label: 'Quests', shortLabel: 'Quests', Icon: ScrollText },
  attributes: { id: 'attributes', label: 'Progress & Achievements', shortLabel: 'Progress', Icon: Award },
  learning: { id: 'learning', label: 'Learning', shortLabel: 'Learning', Icon: BookOpen },
  fitness: { id: 'fitness', label: 'Fitness', shortLabel: 'Fitness', Icon: Dumbbell },
  skills: { id: 'skills', label: 'Skills', shortLabel: 'Skills', Icon: Wrench },
  finance: { id: 'finance', label: 'Finance', shortLabel: 'Finance', Icon: Wallet },
  mental: { id: 'mental', label: 'Mental & Social', shortLabel: 'Reflection', Icon: MessageSquareText },
  analytics: { id: 'analytics', label: 'Analytics', shortLabel: 'Analytics', Icon: BarChart3 },
  aetheria: { id: 'aetheria', label: 'Aetheria', shortLabel: 'World', Icon: Compass },
  guide: { id: 'guide', label: 'Help & Guide', shortLabel: 'Guide', Icon: Library },
  mentor: { id: 'mentor', label: 'Templates', shortLabel: 'Templates', Icon: FileText },
  profile: { id: 'profile', label: 'Profile & Backup', shortLabel: 'Profile', Icon: User },
  admin: { id: 'admin', label: 'Admin Console', shortLabel: 'Admin', Icon: ShieldCheck },
};

export interface NavGroup {
  label: string;
  items: NavSection[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Core',
    items: ['dashboard', 'explore', 'planner', 'habits', 'goals', 'missions'],
  },
  {
    label: 'Growth',
    items: ['attributes', 'learning', 'fitness', 'skills', 'finance', 'mental', 'analytics'],
  },
  {
    label: 'World & Help',
    items: ['aetheria', 'guide', 'mentor', 'profile'],
  },
];

export const MOBILE_PRIMARY_TABS: NavSection[] = [
  'dashboard',
  'habits',
  'explore',
  'attributes',
  'profile',
];
