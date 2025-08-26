/**
 * 通用类型和工具类型定义
 */

// API 响应类型
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  timestamp: number;
}

// 错误类型
export interface AppError {
  code: string;
  message: string;
  stack?: string;
  timestamp: number;
  context?: any;
}

// 加载状态
export enum LoadingState {
  IDLE = 'idle',
  LOADING = 'loading',
  SUCCESS = 'success',
  ERROR = 'error'
}

// 异步状态包装器
export interface AsyncState<T = any> {
  state: LoadingState;
  data?: T;
  error?: AppError;
  timestamp?: number;
}

// 分页信息
export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

// 排序配置
export interface SortConfig {
  field: string;
  direction: 'asc' | 'desc';
}

// 筛选配置
export interface FilterConfig {
  field: string;
  operator: 'eq' | 'ne' | 'gt' | 'gte' | 'lt' | 'lte' | 'contains' | 'startsWith' | 'endsWith';
  value: any;
}

// 键值对类型
export type KeyValuePair = Record<string, any>;

// 深度可选类型
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

// 深度只读类型
export type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object ? DeepReadonly<T[P]> : T[P];
};

// 选择性必需类型
export type RequiredKeys<T, K extends keyof T> = T & Required<Pick<T, K>>;

// 选择性可选类型
export type OptionalKeys<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

// 函数类型
export type VoidFunction = () => void;
export type AsyncVoidFunction = () => Promise<void>;
export type EventHandler<T = any> = (event: T) => void;
export type AsyncEventHandler<T = any> = (event: T) => Promise<void>;

// 颜色值类型
export type ColorValue = string; // hex, rgb, rgba, hsl, hsla

// 尺寸值类型
export type SizeValue = string | number; // px, rem, em, %, vh, vw

// 时间相关类型
export type Timestamp = number;
export type Duration = number; // 毫秒
export type TimeFormat = 'ms' | 's' | 'm' | 'h' | 'd';

// 坐标系统
export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface Rectangle extends Position, Size {}

// 触摸/鼠标事件坐标
export interface PointerPosition extends Position {
  clientX: number;
  clientY: number;
  pageX: number;
  pageY: number;
}

// 设备信息
export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTouchDevice: boolean;
  userAgent: string;
  screen: {
    width: number;
    height: number;
    orientation: 'portrait' | 'landscape';
  };
}

// 浏览器信息
export interface BrowserInfo {
  name: string;
  version: string;
  isSupported: boolean;
  features: {
    localStorage: boolean;
    webgl: boolean;
    webAudio: boolean;
    vibration: boolean;
  };
}

// 环境变量类型
export interface Environment {
  NODE_ENV: 'development' | 'production' | 'test';
  BUILD_TIME: string;
  VERSION: string;
  API_BASE_URL?: string;
  DEBUG: boolean;
}

// 主题变量
export interface ThemeVariables {
  colors: {
    primary: ColorValue;
    secondary: ColorValue;
    background: ColorValue;
    surface: ColorValue;
    text: ColorValue;
    border: ColorValue;
    success: ColorValue;
    warning: ColorValue;
    error: ColorValue;
  };
  
  spacing: {
    xs: SizeValue;
    sm: SizeValue;
    md: SizeValue;
    lg: SizeValue;
    xl: SizeValue;
  };
  
  typography: {
    fontFamily: string;
    fontSize: {
      xs: SizeValue;
      sm: SizeValue;
      md: SizeValue;
      lg: SizeValue;
      xl: SizeValue;
    };
  };
  
  borderRadius: {
    sm: SizeValue;
    md: SizeValue;
    lg: SizeValue;
  };
  
  shadows: {
    sm: string;
    md: string;
    lg: string;
  };
  
  transitions: {
    fast: string;
    normal: string;
    slow: string;
  };
}