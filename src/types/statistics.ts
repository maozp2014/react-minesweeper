/**
 * 统计相关的类型定义
 * 包含游戏统计、排行榜、成就等类型
 */

import { Difficulty, GameConfig, GameResult } from './game';

// 单个难度的统计数据
export interface DifficultyStats {
  gamesPlayed: number;
  gamesWon: number;
  winRate: number;
  bestTime: number;
  averageTime: number;
  currentStreak: number;
  longestStreak: number;
  totalTime: number;
  totalMoves: number;
  averageMoves: number;
  lastPlayed: Date | null;
}

// 游戏统计总览
export interface GameStatistics {
  [Difficulty.BEGINNER]: DifficultyStats;
  [Difficulty.INTERMEDIATE]: DifficultyStats;
  [Difficulty.EXPERT]: DifficultyStats;
  [Difficulty.CUSTOM]: DifficultyStats;
  
  // 全局统计
  global: {
    totalGamesPlayed: number;
    totalGamesWon: number;
    totalTimePlayed: number;
    favoriteDifficulty: Difficulty;
    firstGameDate: Date | null;
    lastGameDate: Date | null;
    longestSession: number;
    shortestWin: number;
  };
}

// 游戏记录
export interface GameRecord extends GameResult {
  sessionId: string;
  isPersonalBest: boolean;
  achievements: string[];
}

// 排行榜条目
export interface LeaderboardEntry {
  rank: number;
  playerName: string;
  time: number;
  date: Date;
  difficulty: Difficulty;
  config: GameConfig;
}

// 成就类型
export enum AchievementType {
  TIME_BASED = 'time_based',
  STREAK_BASED = 'streak_based',
  COUNT_BASED = 'count_based',
  SPECIAL = 'special'
}

// 成就定义
export interface Achievement {
  id: string;
  name: string;
  description: string;
  type: AchievementType;
  difficulty: Difficulty | 'all';
  icon: string;
  
  // 解锁条件
  criteria: {
    type: 'time' | 'wins' | 'streak' | 'games' | 'special';
    value: number;
    operator: 'eq' | 'gt' | 'gte' | 'lt' | 'lte';
  };
  
  // 奖励
  reward?: {
    type: 'theme' | 'sound' | 'title';
    value: string;
  };
}

// 用户成就状态
export interface UserAchievement {
  achievementId: string;
  unlockedAt: Date;
  progress: number;
  isUnlocked: boolean;
}

// 游戏会话信息
export interface GameSession {
  id: string;
  startTime: Date;
  endTime: Date | null;
  gamesPlayed: number;
  gamesWon: number;
  totalTime: number;
  difficulties: Difficulty[];
}

// 统计查询条件
export interface StatsQuery {
  difficulty?: Difficulty | Difficulty[];
  dateRange?: {
    start: Date;
    end: Date;
  };
  limit?: number;
  sortBy?: 'time' | 'date' | 'difficulty' | 'winRate';
  sortOrder?: 'asc' | 'desc';
}

// 统计分析结果
export interface StatsAnalysis {
  trends: {
    winRateChange: number;
    averageTimeChange: number;
    gamesPlayedChange: number;
  };
  
  insights: {
    bestDifficulty: Difficulty;
    improvementAreas: string[];
    recommendations: string[];
  };
  
  predictions: {
    nextBestTime: number;
    winRateForecast: number;
  };
}

// 导出/导入数据格式
export interface ExportData {
  version: string;
  exportDate: Date;
  statistics: GameStatistics;
  records: GameRecord[];
  achievements: UserAchievement[];
  sessions: GameSession[];
}

// 统计操作类型
export type StatisticsAction =
  | { type: 'ADD_GAME_RESULT'; payload: GameResult }
  | { type: 'UPDATE_STATS'; payload: Partial<GameStatistics> }
  | { type: 'RESET_STATS'; payload?: { difficulty?: Difficulty } }
  | { type: 'UNLOCK_ACHIEVEMENT'; payload: { achievementId: string; timestamp: Date } }
  | { type: 'START_SESSION'; payload: string }
  | { type: 'END_SESSION'; payload: { sessionId: string; timestamp: Date } }
  | { type: 'IMPORT_DATA'; payload: ExportData };