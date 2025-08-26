/**
 * MineCounter 地雷计数器组件
 * 显示剩余地雷数量
 */

import React, { memo } from 'react';
import { useGameLogic } from '@/hooks/useGameLogic';

const MineCounter: React.FC = () => {
  const { remainingMines } = useGameLogic();

  // 格式化数字显示（3位数，前面补0）
  const formatCount = (count: number): string => {
    return Math.max(0, count).toString().padStart(3, '0');
  };

  return (
    <div className="mine-counter">
      <span className="mine-counter__icon">💣</span>
      <span className="mine-counter__display">{formatCount(remainingMines)}</span>
    </div>
  );
};

export default memo(MineCounter);