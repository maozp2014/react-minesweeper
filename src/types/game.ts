/**
 * 游戏相关的类型定义
 * 包含游戏状态、单元格、难度等核心类型
 */

// 游戏难度级别
export enum Difficulty {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  EXPERT = 'expert',
  CUSTOM = 'custom'
}

// 游戏状态
export enum GameStatus {
  READY = 'ready',
  PLAYING = 'playing',
  WON = 'won',
  LOST = 'lost',
  PAUSED = 'paused'
}

// 单元格接口
export interface Cell {
  id: string;
  row: number;
  col: number;
  isMine: boolean;
  isRevealed: boolean;
  isFlagged: boolean;
  isQuestionMarked: boolean;
  neighborMines: number;
  isHighlighted: boolean;
}

// 游戏配置
export interface GameConfig {
  rows: number;
  cols: number;
  mines: number;
}

// 坐标接口
export interface Coordinate {
  row: number;
  col: number;
}

// 游戏状态
export interface GameState {
  board: Cell[][];
  config: GameConfig;
  status: GameStatus;
  difficulty: Difficulty;
  mineCount: number;
  flagCount: number;
  timeElapsed: number;
  isFirstClick: boolean;
  revealedCount: number;
  startTime: number | null;
}

// 游戏操作类型
export type GameAction = 
  | { type: 'START_NEW_GAME'; payload: { difficulty: Difficulty; config: GameConfig } }
  | { type: 'REVEAL_CELL'; payload: { row: number; col: number } }
  | { type: 'TOGGLE_FLAG'; payload: { row: number; col: number } }
  | { type: 'TOGGLE_QUESTION'; payload: { row: number; col: number } }
  | { type: 'REVEAL_NEIGHBORS'; payload: { row: number; col: number } }
  | { type: 'PAUSE_GAME' }
  | { type: 'RESUME_GAME' }
  | { type: 'UPDATE_TIMER'; payload: { time: number } }
  | { type: 'GAME_WON' }
  | { type: 'GAME_LOST' }
  | { type: 'RESET_GAME' };

// 游戏事件类型
export interface GameEvent {
  type: 'cell_revealed' | 'cell_flagged' | 'game_won' | 'game_lost' | 'game_started';
  timestamp: number;
  data?: any;
}

// 游戏统计信息
export interface GameStats {
  moves: number;
  timeElapsed: number;
  cellsRevealed: number;
  flagsUsed: number;
  correctFlags: number;
}

// 保存的游戏状态（用于本地存储）
export interface SavedGameState {
  gameState: GameState;
  stats: GameStats;
  timestamp: number;
}

// 游戏结果
export interface GameResult {
  id: string;
  difficulty: Difficulty;
  config: GameConfig;
  result: 'won' | 'lost';
  time: number;
  moves: number;
  date: Date;
  stats: GameStats;
}