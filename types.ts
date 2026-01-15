
export enum DayPhase {
  MORNING = 'Morning',
  BREAKFAST = 'Breakfast',
  LUNCH = 'Lunch',
  NAP = 'Nap',
  EVENING_RESET = 'Evening Reset',
  PRE_DINNER_BUFFER = 'Pre-Dinner Buffer',
  DINNER = 'Dinner',
  NIGHT = 'Night'
}

export enum UserLevel {
  MONK = 'Monk',
  DISCIPLE = 'Disciple',
  WARRIOR = 'Warrior',
  MASTER = 'Master',
  ALPHA = 'Alpha'
}

export interface UserProfile {
  name: string;
  email: string;
  level: UserLevel;
  streak: number;
  absScore: number;
  maintenanceDaysUsedThisWeek: number;
}

export interface HourlyMetric {
  hour: string;
  energy: number;
  focus: number;
}

export interface DailyLog {
  date: string;
  protein: number; 
  carbs: number;
  fat: number;
  calories: number;
  water: number; // in ml
  movementSteps: number;
  disciplineScore: number;
  completedTasks: string[];
  meals: MealLog[];
  naps: NapLog[];
  hourlyMetrics: HourlyMetric[];
}

export interface MealLog {
  id: string;
  time: string;
  phase: DayPhase;
  food: string;
  proteinFirst: boolean;
  maintenance: boolean;
  proteinAmount: number;
  carbsAmount: number;
  fatAmount: number;
  caloriesAmount: number;
  isForbidden?: boolean;
}

export interface NapLog {
  id: string;
  startTime: string;
  duration: number; // minutes
  mentalClarity: number; // 1-5
  coldSplash: boolean;
}

export type Screen = 'dashboard' | 'meals' | 'recovery' | 'tracker' | 'discipline' | 'auth';
