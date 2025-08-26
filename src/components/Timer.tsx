/**
 * Timer 计时器组件
 * 显示游戏进行时间
 */

import React, { memo } from 'react';
import { useTimer } from '@/hooks/useTimer';
import { useGameLogic } from '@/hooks/useGameLogic';

const Timer: React.FC = () => {
  const { gameState } = useGameLogic();
  const { formattedTime, isRunning } = useTimer(gameState.status, gameState.startTime);

  return (
    <div className={`timer ${isRunning ? 'timer--running' : ''}`}>
      <span className="timer__icon">⏱️</span>
      <span className="timer__display">{formattedTime}</span>
    </div>
  );
};

export default memo(Timer);