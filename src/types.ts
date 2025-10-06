export type Game = 'word-search' | 'memory';

export enum GameState {
  SETUP,
  PLAYING,
  FINISHED,
}

// Word Search Types
export enum Difficulty {
  EASY = 8,
  MEDIUM = 10,
  HARD = 12,
}

export interface GameSettings {
  category: string;
  difficulty: Difficulty;
  timer: boolean;
}

export interface Cell {
  row: number;
  col: number;
}

export interface WordPlacement {
  word: string;
  start: Cell;
  end: Cell;
}

// Memory Game Types
export enum MemoryDifficulty {
  EASY = 12, // 4x3 grid
  MEDIUM = 16, // 4x4 grid
  HARD = 20, // 5x4 grid
}

export interface MemoryGameSettings {
  category: string;
  difficulty: MemoryDifficulty;
}

export interface MemoryCardData {
  id: string; // unique id for the card instance, e.g. "cat-1"
  content: string; // The word/symbol, e.g. "cat"
  isFlipped: boolean;
  isMatched: boolean;
}