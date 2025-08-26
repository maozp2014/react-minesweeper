/**
 * 本地存储工具类
 * 提供游戏数据的持久化存储功能
 */

import { 
  GameSettings, 
  GameStatistics, 
  GameRecord, 
  SavedGameState, 
  UserAchievement, 
  GameSession, 
  ExportData 
} from '@/types';
import { STORAGE_KEYS, DEFAULT_SETTINGS } from './constants';

/**
 * 通用存储服务类
 */
export class StorageService {
  /**
   * 检查本地存储是否可用
   */
  static isAvailable(): boolean {
    try {
      const testKey = '__storage_test__';
      localStorage.setItem(testKey, 'test');
      localStorage.removeItem(testKey);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 保存数据到本地存储
   * @param key 存储键名
   * @param data 要保存的数据
   */
  static save<T>(key: string, data: T): boolean {
    try {
      const serialized = JSON.stringify(data, this.dateReplacer);
      localStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      console.error(`Failed to save data for key "${key}":`, error);
      return false;
    }
  }

  /**
   * 从本地存储读取数据
   * @param key 存储键名
   * @param defaultValue 默认值
   */
  static load<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      if (item === null) {
        return defaultValue;
      }
      return JSON.parse(item, this.dateReviver) as T;
    } catch (error) {
      console.error(`Failed to load data for key "${key}":`, error);
      return defaultValue;
    }
  }

  /**
   * 删除存储数据
   * @param key 存储键名
   */
  static remove(key: string): boolean {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Failed to remove data for key "${key}":`, error);
      return false;
    }
  }

  /**
   * 清空所有存储数据
   */
  static clear(): boolean {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Failed to clear storage:', error);
      return false;
    }
  }

  /**
   * 获取存储使用情况
   */
  static getStorageInfo(): { used: number; total: number; available: number } {
    let used = 0;
    const total = 1024 * 1024 * 5; // 假设5MB限制
    
    try {
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          used += localStorage[key].length + key.length;
        }
      }
    } catch (error) {
      console.error('Failed to calculate storage usage:', error);
    }
    
    return {
      used,
      total,
      available: total - used
    };
  }

  /**
   * JSON序列化时的日期处理器
   */
  private static dateReplacer(key: string, value: any): any {
    if (value instanceof Date) {
      return { __type: 'Date', value: value.toISOString() };
    }
    return value;
  }

  /**
   * JSON反序列化时的日期恢复器
   */
  private static dateReviver(key: string, value: any): any {
    if (value && typeof value === 'object' && value.__type === 'Date') {
      return new Date(value.value);
    }
    return value;
  }
}

/**
 * 游戏设置存储管理器
 */
export class SettingsStorage {
  /**
   * 保存游戏设置
   * @param settings 游戏设置
   */
  static save(settings: GameSettings): boolean {
    return StorageService.save(STORAGE_KEYS.SETTINGS, settings);
  }

  /**
   * 加载游戏设置
   */
  static load(): GameSettings {
    return StorageService.load(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  }

  /**
   * 重置游戏设置
   */
  static reset(): boolean {
    return StorageService.save(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  }

  /**
   * 更新部分设置
   * @param partialSettings 部分设置
   */
  static update(partialSettings: Partial<GameSettings>): boolean {
    const currentSettings = this.load();
    const updatedSettings = { ...currentSettings, ...partialSettings };
    return this.save(updatedSettings);
  }

  /**
   * 导出设置
   */
  static export(): string {
    const settings = this.load();
    return JSON.stringify(settings, null, 2);
  }

  /**
   * 导入设置
   * @param settingsJson 设置JSON字符串
   */
  static import(settingsJson: string): boolean {
    try {
      const settings = JSON.parse(settingsJson) as GameSettings;
      return this.save(settings);
    } catch (error) {
      console.error('Failed to import settings:', error);
      return false;
    }
  }
}

/**
 * 游戏统计存储管理器
 */
export class StatisticsStorage {
  /**
   * 保存游戏统计
   * @param statistics 游戏统计
   */
  static save(statistics: GameStatistics): boolean {
    return StorageService.save(STORAGE_KEYS.STATISTICS, statistics);
  }

  /**
   * 加载游戏统计
   */
  static load(): GameStatistics {
    return StorageService.load(STORAGE_KEYS.STATISTICS, this.getDefaultStatistics());
  }

  /**
   * 重置游戏统计
   */
  static reset(): boolean {
    return StorageService.save(STORAGE_KEYS.STATISTICS, this.getDefaultStatistics());
  }

  /**
   * 更新统计数据
   * @param partialStats 部分统计数据
   */
  static update(partialStats: Partial<GameStatistics>): boolean {
    const currentStats = this.load();
    const updatedStats = { ...currentStats, ...partialStats };
    return this.save(updatedStats);
  }

  /**
   * 获取默认统计数据
   */
  private static getDefaultStatistics(): GameStatistics {
    const defaultDifficultyStats = {
      gamesPlayed: 0,
      gamesWon: 0,
      winRate: 0,
      bestTime: 0,
      averageTime: 0,
      currentStreak: 0,
      longestStreak: 0,
      totalTime: 0,
      totalMoves: 0,
      averageMoves: 0,
      lastPlayed: null
    };

    return {
      beginner: { ...defaultDifficultyStats },
      intermediate: { ...defaultDifficultyStats },
      expert: { ...defaultDifficultyStats },
      custom: { ...defaultDifficultyStats },
      global: {
        totalGamesPlayed: 0,
        totalGamesWon: 0,
        totalTimePlayed: 0,
        favoriteDifficulty: 'beginner' as any,
        firstGameDate: null,
        lastGameDate: null,
        longestSession: 0,
        shortestWin: 0
      }
    };
  }
}

/**
 * 游戏记录存储管理器
 */
export class RecordsStorage {
  private static readonly MAX_RECORDS = 1000; // 最大记录数

  /**
   * 保存游戏记录
   * @param records 游戏记录数组
   */
  static save(records: GameRecord[]): boolean {
    // 限制记录数量
    const limitedRecords = records.slice(-this.MAX_RECORDS);
    return StorageService.save(STORAGE_KEYS.RECORDS, limitedRecords);
  }

  /**
   * 加载游戏记录
   */
  static load(): GameRecord[] {
    return StorageService.load(STORAGE_KEYS.RECORDS, []);
  }

  /**
   * 添加新的游戏记录
   * @param record 游戏记录
   */
  static add(record: GameRecord): boolean {
    const records = this.load();
    records.push(record);
    return this.save(records);
  }

  /**
   * 清空游戏记录
   */
  static clear(): boolean {
    return StorageService.save(STORAGE_KEYS.RECORDS, []);
  }

  /**
   * 获取最佳记录
   * @param difficulty 难度（可选）
   * @param limit 限制数量
   */
  static getBestRecords(difficulty?: string, limit: number = 10): GameRecord[] {
    const records = this.load();
    let filteredRecords = records.filter(record => record.result === 'won');
    
    if (difficulty) {
      filteredRecords = filteredRecords.filter(record => record.difficulty === difficulty);
    }
    
    return filteredRecords
      .sort((a, b) => a.time - b.time)
      .slice(0, limit);
  }
}

/**
 * 当前游戏状态存储管理器
 */
export class CurrentGameStorage {
  /**
   * 保存当前游戏状态
   * @param gameState 游戏状态
   */
  static save(gameState: SavedGameState): boolean {
    return StorageService.save(STORAGE_KEYS.CURRENT_GAME, gameState);
  }

  /**
   * 加载当前游戏状态
   */
  static load(): SavedGameState | null {
    return StorageService.load(STORAGE_KEYS.CURRENT_GAME, null);
  }

  /**
   * 清除当前游戏状态
   */
  static clear(): boolean {
    return StorageService.remove(STORAGE_KEYS.CURRENT_GAME);
  }

  /**
   * 检查是否有保存的游戏
   */
  static hasSavedGame(): boolean {
    return this.load() !== null;
  }
}

/**
 * 成就存储管理器
 */
export class AchievementsStorage {
  /**
   * 保存用户成就
   * @param achievements 用户成就数组
   */
  static save(achievements: UserAchievement[]): boolean {
    return StorageService.save(STORAGE_KEYS.ACHIEVEMENTS, achievements);
  }

  /**
   * 加载用户成就
   */
  static load(): UserAchievement[] {
    return StorageService.load(STORAGE_KEYS.ACHIEVEMENTS, []);
  }

  /**
   * 解锁成就
   * @param achievementId 成就ID
   */
  static unlock(achievementId: string): boolean {
    const achievements = this.load();
    const existingIndex = achievements.findIndex(a => a.achievementId === achievementId);
    
    if (existingIndex >= 0) {
      achievements[existingIndex].isUnlocked = true;
      achievements[existingIndex].unlockedAt = new Date();
      achievements[existingIndex].progress = 100;
    } else {
      achievements.push({
        achievementId,
        unlockedAt: new Date(),
        progress: 100,
        isUnlocked: true
      });
    }
    
    return this.save(achievements);
  }

  /**
   * 更新成就进度
   * @param achievementId 成就ID
   * @param progress 进度（0-100）
   */
  static updateProgress(achievementId: string, progress: number): boolean {
    const achievements = this.load();
    const existingIndex = achievements.findIndex(a => a.achievementId === achievementId);
    
    if (existingIndex >= 0) {
      achievements[existingIndex].progress = Math.max(0, Math.min(100, progress));
    } else {
      achievements.push({
        achievementId,
        unlockedAt: new Date(),
        progress: Math.max(0, Math.min(100, progress)),
        isUnlocked: false
      });
    }
    
    return this.save(achievements);
  }
}

/**
 * 游戏会话存储管理器
 */
export class SessionsStorage {
  /**
   * 保存游戏会话
   * @param sessions 游戏会话数组
   */
  static save(sessions: GameSession[]): boolean {
    return StorageService.save(STORAGE_KEYS.SESSIONS, sessions);
  }

  /**
   * 加载游戏会话
   */
  static load(): GameSession[] {
    return StorageService.load(STORAGE_KEYS.SESSIONS, []);
  }

  /**
   * 添加新会话
   * @param session 游戏会话
   */
  static add(session: GameSession): boolean {
    const sessions = this.load();
    sessions.push(session);
    return this.save(sessions);
  }

  /**
   * 更新会话
   * @param sessionId 会话ID
   * @param updates 更新数据
   */
  static update(sessionId: string, updates: Partial<GameSession>): boolean {
    const sessions = this.load();
    const sessionIndex = sessions.findIndex(s => s.id === sessionId);
    
    if (sessionIndex >= 0) {
      sessions[sessionIndex] = { ...sessions[sessionIndex], ...updates };
      return this.save(sessions);
    }
    
    return false;
  }
}

/**
 * 数据导出/导入管理器
 */
export class DataManager {
  /**
   * 导出所有数据
   */
  static export(): ExportData {
    return {
      version: '1.0.0',
      exportDate: new Date(),
      statistics: StatisticsStorage.load(),
      records: RecordsStorage.load(),
      achievements: AchievementsStorage.load(),
      sessions: SessionsStorage.load()
    };
  }

  /**
   * 导入数据
   * @param data 导入的数据
   */
  static import(data: ExportData): boolean {
    try {
      // 验证数据格式
      if (!this.validateExportData(data)) {
        throw new Error('Invalid export data format');
      }

      // 备份当前数据
      const backup = this.export();

      try {
        // 导入数据
        StatisticsStorage.save(data.statistics);
        RecordsStorage.save(data.records);
        AchievementsStorage.save(data.achievements);
        SessionsStorage.save(data.sessions);
        
        return true;
      } catch (error) {
        // 如果导入失败，恢复备份
        this.restore(backup);
        throw error;
      }
    } catch (error) {
      console.error('Failed to import data:', error);
      return false;
    }
  }

  /**
   * 恢复数据
   * @param data 要恢复的数据
   */
  private static restore(data: ExportData): boolean {
    try {
      StatisticsStorage.save(data.statistics);
      RecordsStorage.save(data.records);
      AchievementsStorage.save(data.achievements);
      SessionsStorage.save(data.sessions);
      return true;
    } catch (error) {
      console.error('Failed to restore data:', error);
      return false;
    }
  }

  /**
   * 验证导出数据格式
   * @param data 要验证的数据
   */
  private static validateExportData(data: any): data is ExportData {
    return (
      data &&
      typeof data === 'object' &&
      'version' in data &&
      'exportDate' in data &&
      'statistics' in data &&
      'records' in data &&
      'achievements' in data &&
      'sessions' in data
    );
  }

  /**
   * 获取数据大小（字节）
   */
  static getDataSize(): number {
    const data = this.export();
    return new Blob([JSON.stringify(data)]).size;
  }

  /**
   * 清空所有数据
   */
  static clearAll(): boolean {
    return StorageService.clear();
  }
}