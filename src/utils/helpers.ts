/**
 * 通用辅助工具函数
 * 提供常用的工具方法和格式化函数
 */

import { DeviceInfo, BrowserInfo, Difficulty } from '@/types';

/**
 * 时间格式化工具
 */
export class TimeFormatter {
  /**
   * 格式化秒数为 MM:SS 格式
   * @param seconds 秒数
   * @returns 格式化的时间字符串
   */
  static formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  }

  /**
   * 格式化毫秒为人类可读格式
   * @param milliseconds 毫秒数
   * @returns 格式化的时间字符串
   */
  static formatDuration(milliseconds: number): string {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}天 ${hours % 24}小时`;
    } else if (hours > 0) {
      return `${hours}小时 ${minutes % 60}分钟`;
    } else if (minutes > 0) {
      return `${minutes}分钟 ${seconds % 60}秒`;
    } else {
      return `${seconds}秒`;
    }
  }

  /**
   * 获取相对时间描述
   * @param date 日期
   * @returns 相对时间字符串
   */
  static getRelativeTime(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSeconds < 60) {
      return '刚刚';
    } else if (diffMinutes < 60) {
      return `${diffMinutes}分钟前`;
    } else if (diffHours < 24) {
      return `${diffHours}小时前`;
    } else if (diffDays < 7) {
      return `${diffDays}天前`;
    } else {
      return date.toLocaleDateString();
    }
  }
}

/**
 * 数字格式化工具
 */
export class NumberFormatter {
  /**
   * 格式化大数字（添加千分位分隔符）
   * @param num 数字
   * @returns 格式化的数字字符串
   */
  static formatNumber(num: number): string {
    return num.toLocaleString();
  }

  /**
   * 格式化百分比
   * @param value 值
   * @param total 总数
   * @param decimals 小数位数
   * @returns 格式化的百分比字符串
   */
  static formatPercentage(value: number, total: number, decimals: number = 1): string {
    if (total === 0) return '0%';
    const percentage = (value / total) * 100;
    return `${percentage.toFixed(decimals)}%`;
  }

  /**
   * 格式化文件大小
   * @param bytes 字节数
   * @returns 格式化的文件大小字符串
   */
  static formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 B';
    
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
  }

  /**
   * 生成随机ID
   * @param length 长度
   * @returns 随机ID字符串
   */
  static generateId(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }
}

/**
 * 设备检测工具
 */
export class DeviceDetector {
  /**
   * 获取设备信息
   * @returns 设备信息对象
   */
  static getDeviceInfo(): DeviceInfo {
    const userAgent = navigator.userAgent;
    
    // 检测移动设备
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
    
    // 检测平板设备
    const isTablet = /iPad|Android(?!.*Mobile)/i.test(userAgent) || 
                    (isMobile && window.innerWidth >= 768);
    
    // 检测桌面设备
    const isDesktop = !isMobile && !isTablet;
    
    // 检测触摸设备
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // 获取屏幕信息
    const screen = {
      width: window.screen.width,
      height: window.screen.height,
      orientation: window.innerWidth > window.innerHeight ? 'landscape' as const : 'portrait' as const
    };

    return {
      isMobile,
      isTablet,
      isDesktop,
      isTouchDevice,
      userAgent,
      screen
    };
  }
}

/**
 * 浏览器检测工具
 */
export class BrowserDetector {
  /**
   * 获取浏览器信息
   * @returns 浏览器信息对象
   */
  static getBrowserInfo(): BrowserInfo {
    const userAgent = navigator.userAgent;
    let name = 'Unknown';
    let version = 'Unknown';

    // 检测浏览器类型和版本
    if (userAgent.indexOf('Chrome') !== -1) {
      name = 'Chrome';
      version = this.extractVersion(userAgent, /Chrome\/(\d+)/);
    } else if (userAgent.indexOf('Firefox') !== -1) {
      name = 'Firefox';
      version = this.extractVersion(userAgent, /Firefox\/(\d+)/);
    } else if (userAgent.indexOf('Safari') !== -1) {
      name = 'Safari';
      version = this.extractVersion(userAgent, /Version\/(\d+)/);
    } else if (userAgent.indexOf('Edge') !== -1) {
      name = 'Edge';
      version = this.extractVersion(userAgent, /Edge\/(\d+)/);
    }

    // 检查浏览器支持的功能
    const features = {
      localStorage: this.checkLocalStorage(),
      webgl: this.checkWebGL(),
      webAudio: this.checkWebAudio(),
      vibration: this.checkVibration()
    };

    // 判断是否为支持的浏览器
    const supportedBrowsers = ['Chrome', 'Firefox', 'Safari', 'Edge'];
    const isSupported = supportedBrowsers.includes(name) && parseInt(version) >= 80;

    return {
      name,
      version,
      isSupported,
      features
    };
  }

  /**
   * 从用户代理字符串中提取版本号
   * @param userAgent 用户代理字符串
   * @param regex 正则表达式
   * @returns 版本号
   */
  private static extractVersion(userAgent: string, regex: RegExp): string {
    const match = userAgent.match(regex);
    return match ? match[1] : 'Unknown';
  }

  /**
   * 检查本地存储支持
   * @returns 是否支持
   */
  private static checkLocalStorage(): boolean {
    try {
      const test = '__test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }

  /**
   * 检查WebGL支持
   * @returns 是否支持
   */
  private static checkWebGL(): boolean {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && canvas.getContext('webgl'));
    } catch {
      return false;
    }
  }

  /**
   * 检查Web Audio支持
   * @returns 是否支持
   */
  private static checkWebAudio(): boolean {
    return !!(window.AudioContext || (window as any).webkitAudioContext);
  }

  /**
   * 检查振动API支持
   * @returns 是否支持
   */
  private static checkVibration(): boolean {
    return 'vibrate' in navigator;
  }
}

/**
 * 游戏工具函数
 */
export class GameUtils {
  /**
   * 获取难度显示名称
   * @param difficulty 难度枚举
   * @returns 显示名称
   */
  static getDifficultyName(difficulty: Difficulty): string {
    const names = {
      [Difficulty.BEGINNER]: '初级',
      [Difficulty.INTERMEDIATE]: '中级',
      [Difficulty.EXPERT]: '高级',
      [Difficulty.CUSTOM]: '自定义'
    };
    
    return names[difficulty] || '未知';
  }

  /**
   * 计算游戏分数
   * @param time 用时（秒）
   * @param moves 移动次数
   * @param difficulty 难度
   * @returns 分数
   */
  static calculateScore(time: number, moves: number, difficulty: Difficulty): number {
    // 基础分数根据难度设定
    const baseScores = {
      [Difficulty.BEGINNER]: 1000,
      [Difficulty.INTERMEDIATE]: 2000,
      [Difficulty.EXPERT]: 3000,
      [Difficulty.CUSTOM]: 1500
    };

    const baseScore = baseScores[difficulty] || 1000;
    
    // 时间奖励（越快分数越高）
    const timeBonus = Math.max(0, baseScore - time * 10);
    
    // 效率奖励（移动次数越少分数越高）
    const efficiencyBonus = Math.max(0, (baseScore / 2) - moves * 5);
    
    return Math.round(baseScore + timeBonus + efficiencyBonus);
  }

  /**
   * 生成游戏分享文本
   * @param time 用时
   * @param difficulty 难度
   * @param won 是否获胜
   * @returns 分享文本
   */
  static generateShareText(time: number, difficulty: Difficulty, won: boolean): string {
    const difficultyName = this.getDifficultyName(difficulty);
    const timeText = TimeFormatter.formatTime(time);
    const result = won ? '获胜' : '失败';
    
    return `我在React扫雷游戏${difficultyName}难度下${result}了！用时${timeText}。快来挑战吧！`;
  }
}

/**
 * 防抖函数
 * @param func 要防抖的函数
 * @param wait 等待时间（毫秒）
 * @returns 防抖后的函数
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

/**
 * 节流函数
 * @param func 要节流的函数
 * @param limit 限制时间（毫秒）
 * @returns 节流后的函数
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * 深拷贝函数
 * @param obj 要拷贝的对象
 * @returns 拷贝后的对象
 */
export function deepClone<T>(obj: T): T {
  if (obj === null || typeof obj !== 'object') {
    return obj;
  }
  
  if (obj instanceof Date) {
    return new Date(obj.getTime()) as T;
  }
  
  if (obj instanceof Array) {
    return obj.map(item => deepClone(item)) as T;
  }
  
  if (typeof obj === 'object') {
    const clonedObj = {} as T;
    for (const key in obj) {
      if (obj.hasOwnProperty(key)) {
        clonedObj[key] = deepClone(obj[key]);
      }
    }
    return clonedObj;
  }
  
  return obj;
}

/**
 * 延迟执行函数
 * @param ms 延迟时间（毫秒）
 * @returns Promise
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 随机选择数组中的元素
 * @param array 数组
 * @returns 随机元素
 */
export function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

/**
 * 洗牌算法（Fisher-Yates）
 * @param array 要洗牌的数组
 * @returns 洗牌后的新数组
 */
export function shuffle<T>(array: T[]): T[] {
  const shuffled = [...array];
  
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  
  return shuffled;
}

/**
 * 检查对象是否为空
 * @param obj 对象
 * @returns 是否为空
 */
export function isEmpty(obj: any): boolean {
  if (obj == null) return true;
  if (Array.isArray(obj) || typeof obj === 'string') return obj.length === 0;
  if (typeof obj === 'object') return Object.keys(obj).length === 0;
  return false;
}

/**
 * 将数字限制在指定范围内
 * @param value 值
 * @param min 最小值
 * @param max 最大值
 * @returns 限制后的值
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}