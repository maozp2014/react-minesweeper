/**
 * 游戏常量配置
 * 包含难度配置、游戏规则常量等
 */

import { Difficulty, GameConfig, GameSettings, Theme, Language, AnimationType, SoundType } from '@/types';

// 难度配置常量
export const DIFFICULTY_CONFIGS: Record<Difficulty, GameConfig> = {
  [Difficulty.BEGINNER]: { 
    rows: 9, 
    cols: 9, 
    mines: 10 
  },
  [Difficulty.INTERMEDIATE]: { 
    rows: 16, 
    cols: 16, 
    mines: 40 
  },
  [Difficulty.EXPERT]: { 
    rows: 16, 
    cols: 30, 
    mines: 99 
  },
  [Difficulty.CUSTOM]: { 
    rows: 9, 
    cols: 9, 
    mines: 10 
  }
};

// 游戏规则常量
export const GAME_RULES = {
  // 棋盘限制
  MIN_ROWS: 5,
  MAX_ROWS: 50,
  MIN_COLS: 5,
  MAX_COLS: 50,
  MIN_MINES: 1,
  
  // 地雷密度限制（最大占用格子的百分比）
  MAX_MINE_DENSITY: 0.8,
  
  // 首次点击保护区域大小（以点击位置为中心的正方形边长）
  SAFE_ZONE_SIZE: 3,
  
  // 计时器相关
  TIMER_INTERVAL: 1000, // 1秒
  MAX_TIME: 9999, // 最大显示时间（秒）
  
  // 动画时长（毫秒）
  ANIMATION_DURATION: {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500
  },
  
  // 触摸操作
  LONG_PRESS_DURATION: 500, // 长按时长（毫秒）
  DOUBLE_TAP_THRESHOLD: 300, // 双击时间阈值（毫秒）
  
  // 自动保存间隔
  AUTO_SAVE_INTERVAL: 5000 // 5秒
} as const;

// 默认游戏设置
export const DEFAULT_SETTINGS: GameSettings = {
  // 游戏配置
  difficulty: Difficulty.BEGINNER,
  customConfig: DIFFICULTY_CONFIGS[Difficulty.BEGINNER],
  
  // 游戏行为设置
  markingEnabled: true,
  quickStart: false,
  autoReveal: true,
  
  // 界面设置
  theme: Theme.LIGHT,
  language: Language.ZH_CN,
  animationType: AnimationType.BASIC,
  soundType: SoundType.BASIC,
  
  // 音效设置
  soundEnabled: true,
  soundVolume: 70,
  
  // 动画设置
  animationEnabled: true,
  animationSpeed: 1.0,
  
  // 辅助功能
  highContrast: false,
  largeText: false,
  reduceMotion: false,
  
  // 游戏提示
  showHints: true,
  showTimer: true,
  showMoveCount: true,
  
  // 键盘设置
  keyboardNavigation: true,
  keyboardShortcuts: true
};

// 键盘快捷键映射
export const KEYBOARD_SHORTCUTS = {
  // 游戏控制
  NEW_GAME: ['n', 'F2'],
  RESTART: ['r'],
  PAUSE: ['p', 'Space'],
  
  // 难度切换
  BEGINNER: ['1'],
  INTERMEDIATE: ['2'],
  EXPERT: ['3'],
  
  // 导航
  MOVE_UP: ['ArrowUp', 'w'],
  MOVE_DOWN: ['ArrowDown', 's'],
  MOVE_LEFT: ['ArrowLeft', 'a'],
  MOVE_RIGHT: ['ArrowRight', 'd'],
  
  // 操作
  REVEAL: ['Enter', ' '],
  FLAG: ['f'],
  QUESTION: ['q'],
  
  // 界面
  TOGGLE_HELP: ['h', 'F1'],
  TOGGLE_SETTINGS: ['Escape'],
  TOGGLE_STATS: ['t']
} as const;

// 存储键名常量
export const STORAGE_KEYS = {
  SETTINGS: 'minesweeper-settings',
  STATISTICS: 'minesweeper-statistics',
  RECORDS: 'minesweeper-records',
  CURRENT_GAME: 'minesweeper-current-game',
  ACHIEVEMENTS: 'minesweeper-achievements',
  SESSIONS: 'minesweeper-sessions'
} as const;

// 事件名称常量
export const EVENTS = {
  GAME_START: 'game:start',
  GAME_END: 'game:end',
  GAME_PAUSE: 'game:pause',
  GAME_RESUME: 'game:resume',
  CELL_REVEAL: 'cell:reveal',
  CELL_FLAG: 'cell:flag',
  SETTINGS_CHANGE: 'settings:change',
  ACHIEVEMENT_UNLOCK: 'achievement:unlock'
} as const;

// CSS 类名常量
export const CSS_CLASSES = {
  // 游戏状态
  GAME_READY: 'game--ready',
  GAME_PLAYING: 'game--playing',
  GAME_WON: 'game--won',
  GAME_LOST: 'game--lost',
  GAME_PAUSED: 'game--paused',
  
  // 单元格状态
  CELL_HIDDEN: 'cell--hidden',
  CELL_REVEALED: 'cell--revealed',
  CELL_FLAGGED: 'cell--flagged',
  CELL_QUESTIONED: 'cell--questioned',
  CELL_MINE: 'cell--mine',
  CELL_HIGHLIGHTED: 'cell--highlighted',
  
  // 主题
  THEME_LIGHT: 'theme--light',
  THEME_DARK: 'theme--dark',
  THEME_CLASSIC: 'theme--classic',
  
  // 设备类型
  DEVICE_MOBILE: 'device--mobile',
  DEVICE_TABLET: 'device--tablet',
  DEVICE_DESKTOP: 'device--desktop',
  
  // 动画
  ANIMATION_NONE: 'animation--none',
  ANIMATION_BASIC: 'animation--basic',
  ANIMATION_ENHANCED: 'animation--enhanced'
} as const;

// 错误消息常量
export const ERROR_MESSAGES = {
  INVALID_BOARD_SIZE: '无效的棋盘尺寸',
  INVALID_MINE_COUNT: '无效的地雷数量',
  INVALID_COORDINATES: '无效的坐标',
  GAME_NOT_STARTED: '游戏尚未开始',
  GAME_ALREADY_ENDED: '游戏已结束',
  STORAGE_NOT_AVAILABLE: '本地存储不可用',
  SAVE_FAILED: '保存失败',
  LOAD_FAILED: '加载失败',
  INVALID_SETTINGS: '无效的设置配置'
} as const;

// 成功消息常量
export const SUCCESS_MESSAGES = {
  GAME_WON: '恭喜获胜！',
  GAME_SAVED: '游戏已保存',
  SETTINGS_SAVED: '设置已保存',
  STATS_RESET: '统计数据已重置',
  ACHIEVEMENT_UNLOCKED: '成就解锁！'
} as const;

// 数字常量
export const NUMBERS = {
  ZERO: 0,
  ONE: 1,
  TWO: 2,
  THREE: 3,
  FOUR: 4,
  FIVE: 5,
  SIX: 6,
  SEVEN: 7,
  EIGHT: 8
} as const;

// 调试模式常量
export const DEBUG = {
  ENABLED: import.meta.env.MODE === 'development',
  LOG_LEVEL: import.meta.env.MODE === 'development' ? 'debug' : 'error',
  SHOW_MINES: false, // 开发时是否显示所有地雷
  PERFORMANCE_MONITORING: true
} as const;

// 版本信息
export const VERSION_INFO = {
  VERSION: '1.0.0',
  BUILD_DATE: new Date().toISOString(),
  BUILD_NUMBER: Date.now().toString(),
  GIT_HASH: 'unknown'
} as const;