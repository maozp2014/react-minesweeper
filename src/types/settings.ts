/**
 * 设置相关的类型定义
 * 包含游戏设置、主题、语言等配置类型
 */

import { Difficulty, GameConfig } from './game';

// 主题类型
export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  CLASSIC = 'classic'
}

// 语言类型
export enum Language {
  ZH_CN = 'zh-CN',
  EN_US = 'en-US'
}

// 动画类型
export enum AnimationType {
  NONE = 'none',
  BASIC = 'basic',
  ENHANCED = 'enhanced'
}

// 声音类型
export enum SoundType {
  NONE = 'none',
  BASIC = 'basic',
  ENHANCED = 'enhanced'
}

// 游戏设置
export interface GameSettings {
  // 游戏配置
  difficulty: Difficulty;
  customConfig: GameConfig;
  
  // 游戏行为设置
  markingEnabled: boolean;        // 是否启用问号标记
  quickStart: boolean;           // 是否快速开始（跳过确认）
  autoReveal: boolean;           // 双击自动展开
  
  // 界面设置
  theme: Theme;
  language: Language;
  animationType: AnimationType;
  soundType: SoundType;
  
  // 音效设置
  soundEnabled: boolean;
  soundVolume: number;           // 0-100
  
  // 动画设置
  animationEnabled: boolean;
  animationSpeed: number;        // 0.5-2.0 倍速
  
  // 辅助功能
  highContrast: boolean;         // 高对比度模式
  largeText: boolean;            // 大字体模式
  reduceMotion: boolean;         // 减少动画
  
  // 游戏提示
  showHints: boolean;            // 显示操作提示
  showTimer: boolean;            // 显示计时器
  showMoveCount: boolean;        // 显示步数
  
  // 键盘设置
  keyboardNavigation: boolean;   // 键盘导航
  keyboardShortcuts: boolean;    // 键盘快捷键
}

// 设置操作类型
export type SettingsAction =
  | { type: 'UPDATE_DIFFICULTY'; payload: Difficulty }
  | { type: 'UPDATE_CUSTOM_CONFIG'; payload: GameConfig }
  | { type: 'TOGGLE_MARKING'; payload: boolean }
  | { type: 'TOGGLE_QUICK_START'; payload: boolean }
  | { type: 'TOGGLE_AUTO_REVEAL'; payload: boolean }
  | { type: 'UPDATE_THEME'; payload: Theme }
  | { type: 'UPDATE_LANGUAGE'; payload: Language }
  | { type: 'UPDATE_ANIMATION_TYPE'; payload: AnimationType }
  | { type: 'UPDATE_SOUND_TYPE'; payload: SoundType }
  | { type: 'TOGGLE_SOUND'; payload: boolean }
  | { type: 'UPDATE_SOUND_VOLUME'; payload: number }
  | { type: 'TOGGLE_ANIMATION'; payload: boolean }
  | { type: 'UPDATE_ANIMATION_SPEED'; payload: number }
  | { type: 'TOGGLE_HIGH_CONTRAST'; payload: boolean }
  | { type: 'TOGGLE_LARGE_TEXT'; payload: boolean }
  | { type: 'TOGGLE_REDUCE_MOTION'; payload: boolean }
  | { type: 'TOGGLE_SHOW_HINTS'; payload: boolean }
  | { type: 'TOGGLE_SHOW_TIMER'; payload: boolean }
  | { type: 'TOGGLE_SHOW_MOVE_COUNT'; payload: boolean }
  | { type: 'TOGGLE_KEYBOARD_NAVIGATION'; payload: boolean }
  | { type: 'TOGGLE_KEYBOARD_SHORTCUTS'; payload: boolean }
  | { type: 'RESET_SETTINGS' }
  | { type: 'IMPORT_SETTINGS'; payload: Partial<GameSettings> };

// 设置分类
export interface SettingsCategory {
  id: string;
  name: string;
  description: string;
  settings: string[];
}

// 设置项定义
export interface SettingItem {
  key: keyof GameSettings;
  type: 'boolean' | 'number' | 'enum' | 'object';
  label: string;
  description: string;
  defaultValue: any;
  validation?: (value: any) => boolean;
  options?: { value: any; label: string }[];
  min?: number;
  max?: number;
  step?: number;
}