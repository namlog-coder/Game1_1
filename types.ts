
export enum GameLevel {
  EASY = 1,
  MEDIUM = 2,
  HARD = 3
}

export interface GameState {
  currentCount: number;
  score: number;
  level: GameLevel;
  badges: string[];
  isStarted: boolean;
  showReward: boolean;
  lastAttemptCorrect: boolean | null;
}

export interface CountingItem {
  id: number;
  emoji: string;
  size: string;
}
