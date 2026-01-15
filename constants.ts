
import { DayPhase } from './types';

export const COLORS = {
  black: '#0a0a0a',
  white: '#f5f5f5',
  gold: '#c5a059',
  mutedGold: '#c5a05933',
  danger: '#ef4444',
  success: '#22c55e',
};

export const PHASE_SCHEDULE = [
  { phase: DayPhase.MORNING, start: '05:00', end: '08:00' },
  { phase: DayPhase.BREAKFAST, start: '08:00', end: '10:00' },
  { phase: DayPhase.LUNCH, start: '12:00', end: '14:00' },
  { phase: DayPhase.NAP, start: '14:00', end: '16:00' },
  { phase: DayPhase.EVENING_RESET, start: '17:00', end: '19:00' },
  { phase: DayPhase.PRE_DINNER_BUFFER, start: '19:00', end: '20:00' },
  { phase: DayPhase.DINNER, start: '20:00', end: '22:00' },
  { phase: DayPhase.NIGHT, start: '22:00', end: '05:00' },
];

export const FORBIDDEN_FOODS = [
  'Sugar', 'Packaged Snacks', 'Soda', 'Deep Fried', 'Maida'
];

export const PHASE_RULES: Record<string, string[]> = {
  [DayPhase.BREAKFAST]: ['Mandatory Protein Gate', 'No Carbs First'],
  [DayPhase.DINNER]: ['Abs Mode Required if Buffer Skipped', 'Protein Dominant'],
  [DayPhase.NAP]: ['90-min Full Screen Mode', 'Silence Notifications'],
};

export const QUOTES = [
  "Build the body. Master the mind.",
  "Discipline is the highest form of self-love.",
  "The monk eats for fuel, not for feelings.",
  "Rest is a weapon, not a weakness.",
  "A warrior does not seek comfort; a warrior seeks clarity."
];
