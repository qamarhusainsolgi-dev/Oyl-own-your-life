export type AttributeKey =
  | 'intelligence'
  | 'knowledge'
  | 'physical_fitness'
  | 'discipline'
  | 'skills'
  | 'financial_intelligence'
  | 'social_intelligence'
  | 'mental_strength'
  | 'creativity'
  | 'productivity';

export interface AttributeDefinition {
  key: AttributeKey;
  name: string;
  shortName: string;
  description: string;
}

export interface AttributeHistoryEntry {
  id: string;
  attributeKey: AttributeKey;
  delta: number;
  reason: string;
  source: 'activity' | 'manual';
  timestamp: string;
}

export interface AttributeState {
  key: AttributeKey;
  score: number;
  updatedAt: string;
}

export type XpSourceType =
  | 'habit'
  | 'mission'
  | 'goal'
  | 'milestone'
  | 'planner'
  | 'study'
  | 'reading'
  | 'workout'
  | 'skill'
  | 'journal'
  | 'challenge'
  | 'streak'
  | 'correction'
  | 'manual';

export interface XpEvent {
  id: string;
  sourceId: string;
  sourceType: XpSourceType;
  sourceModule?: string;
  idempotencyKey?: string;
  localDate?: string;
  amount: number;
  reason: string;
  attributeKey?: AttributeKey;
  correctionOfEventId?: string;
  timestamp: string;
}

export interface LevelUpEvent {
  id: string;
  previousLevel: number;
  newLevel: number;
  rankTitle: string;
  totalXpAtEvent: number;
  triggerEventId: string;
  triggerReason: string;
  localDate: string;
  timestamp: string;
}

export type AchievementCategory =
  | 'consistency'
  | 'learning'
  | 'fitness'
  | 'skills'
  | 'missions'
  | 'goals'
  | 'personal_development';

export interface UnlockedAchievementRecord {
  id: string;
  title: string;
  category: AchievementCategory;
  description: string;
  unlockedAt: string;
  localDate: string;
}

export type GoalTimeframe = 'long_term' | 'monthly' | 'weekly' | 'daily';

export interface GoalMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export type GoalStatus = 'not_started' | 'active' | 'paused' | 'completed';

export interface Goal {
  id: string;
  title: string;
  description: string;
  timeframe: GoalTimeframe;
  category: string;
  targetDate: string;
  progress: number;
  milestones: GoalMilestone[];
  completed: boolean;
  paused?: boolean;
  archived?: boolean;
  status?: GoalStatus;
  createdAt: string;
  completedAt?: string;
}

export type TaskPriority = 'low' | 'medium' | 'high';

export interface DailyPlanTask {
  id: string;
  date: string;
  title: string;
  timeBlock: string;
  category?: string;
  priority?: TaskPriority;
  deadline?: string;
  completed: boolean;
  goalId?: string;
  createdAt: string;
}

export interface WeeklyReview {
  id: string;
  weekStartDate: string;
  wins: string;
  challenges: string;
  nextWeekFocus: string;
  rating: number;
  createdAt: string;
}

export type HabitTrackingMode = 'completion' | 'quantity' | 'duration';

export interface Habit {
  id: string;
  title: string;
  description?: string;
  category: string;
  attributeKey: AttributeKey;
  xpReward: number;
  targetDaysPerWeek: number;
  trackingMode?: HabitTrackingMode;
  targetValue?: number;
  unit?: string;
  createdAt: string;
  archived: boolean;
}

export interface HabitLog {
  id: string;
  habitId: string;
  date: string;
  completed: boolean;
  skipped?: boolean;
  value?: number;
  completedAt: string;
}

export type MissionType =
  | 'daily'
  | 'weekly'
  | 'personal'
  | 'learning'
  | 'fitness'
  | 'discipline';

export type MissionDifficulty = 'easy' | 'medium' | 'hard' | 'elite';

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: MissionType;
  category: string;
  difficulty: MissionDifficulty;
  xpReward: number;
  attributeKey: AttributeKey;
  deadline: string;
  completed: boolean;
  skipped?: boolean;
  createdAt: string;
  completedAt?: string;
}

export interface StudySession {
  id: string;
  subject: string;
  topic?: string;
  durationMinutes: number;
  notes: string;
  date: string;
  createdAt: string;
}

export interface LearningMilestone {
  id: string;
  title: string;
  completed: boolean;
}

export interface LearningObjective {
  id: string;
  title: string;
  subject: string;
  notes?: string;
  targetDate?: string;
  milestones: LearningMilestone[];
  progress: number;
  completed: boolean;
  createdAt: string;
}

export interface ReadingItem {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  currentPage: number;
  status: 'queued' | 'reading' | 'completed';
  notes: string;
  updatedAt: string;
}

export interface KnowledgeNote {
  id: string;
  title: string;
  tag: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutLog {
  id: string;
  title: string;
  type: 'strength' | 'cardio' | 'mobility' | 'sport' | 'other';
  durationMinutes: number;
  intensity: 'low' | 'moderate' | 'high';
  notes: string;
  date: string;
  createdAt: string;
}

export interface PhysicalDailyLog {
  id: string;
  date: string;
  steps: number;
  sleepHours: number;
  weightKg?: number;
  energyLevel: number;
}

export type SkillProficiency = 'beginner' | 'developing' | 'proficient' | 'advanced';

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  proficiencyLevel?: SkillProficiency;
  learningGoal?: string;
  notes?: string;
  practiceMinutes: number;
  roadmap: { id: string; title: string; completed: boolean }[];
  projects: string[];
  createdAt: string;
}

export interface FinanceEntry {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  note: string;
  date: string;
  createdAt: string;
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  createdAt: string;
}

export interface BusinessIdea {
  id: string;
  title: string;
  problem: string;
  solution: string;
  status: 'concept' | 'validating' | 'building' | 'launched';
  notes: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  mood: number;
  reflection: string;
  gratitude: string;
  communicationPractice: string;
  confidenceExercise: string;
  createdAt: string;
}

export interface PersonalChallenge {
  id: string;
  title: string;
  area: 'confidence' | 'communication' | 'emotional' | 'mindset';
  durationDays: number;
  completedDays: number;
  completed: boolean;
  createdAt: string;
}

export interface UserPreferences {
  displayName: string;
  motto: string;
  dailyXpTarget: number;
  currencySymbol: string;
  aiApiEndpoint: string;
  aiModel: string;
  aiApiKeyConfigured: boolean;
  onboardingCompleted?: boolean;
  selectedLifeAreas?: AttributeKey[];
  avatarInitial?: string;
  avatarDataUrl?: string;
  avatarPreset?: string;
}

export interface EvolveDatabaseSnapshot {
  version: number;
  exportedAt: string;
  preferences: UserPreferences;
  attributes: AttributeState[];
  attributeHistory: AttributeHistoryEntry[];
  xpEvents: XpEvent[];
  goals: Goal[];
  dailyPlanTasks: DailyPlanTask[];
  weeklyReviews: WeeklyReview[];
  habits: Habit[];
  habitLogs: HabitLog[];
  missions: Mission[];
  studySessions: StudySession[];
  learningSubjects?: string[];
  learningObjectives?: LearningObjective[];
  readingItems: ReadingItem[];
  knowledgeNotes: KnowledgeNote[];
  workouts: WorkoutLog[];
  physicalLogs: PhysicalDailyLog[];
  skills: SkillItem[];
  financeEntries: FinanceEntry[];
  savingsGoals: SavingsGoal[];
  businessIdeas: BusinessIdea[];
  journalEntries: JournalEntry[];
  personalChallenges: PersonalChallenge[];
  levelHistory?: LevelUpEvent[];
  achievementUnlocks?: UnlockedAchievementRecord[];
  streakFreeze?: StreakFreezeState;
}

export interface StreakFreezeState {
  available: number;
  maxCapacity: number;
  frozenDates: string[];
  earnedMilestoneIds: string[];
  armedForMissedDay?: boolean;
  lastUpdatedAt?: string;
}

export type StorageStatus = 'loading' | 'saved' | 'saving' | 'load_error' | 'write_error';

export type NavSection =
  | 'dashboard'
  | 'explore'
  | 'planner'
  | 'habits'
  | 'goals'
  | 'missions'
  | 'attributes'
  | 'learning'
  | 'fitness'
  | 'skills'
  | 'finance'
  | 'mental'
  | 'analytics'
  | 'aetheria'
  | 'guide'
  | 'mentor'
  | 'profile'
  | 'admin';
