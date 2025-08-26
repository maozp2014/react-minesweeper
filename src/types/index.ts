/**
 * 类型定义统一导出
 * 提供项目中所有类型的统一入口
 */

// 游戏相关类型
export * from './game';

// 设置相关类型
export * from './settings';

// 统计相关类型
export * from './statistics';

// 通用类型
export * from './common';

// 类型工具函数
export type { ComponentProps, ReactNode, FC, MouseEvent, KeyboardEvent } from 'react';