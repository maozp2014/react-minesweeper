/**
 * 计时器相关的自定义Hook
 */

import { useEffect, useRef, useState } from 'react';
import { GameStatus } from '@/types';

/**
 * 游戏计时器Hook
 * @param gameStatus 游戏状态
 * @param startTime 游戏开始时间
 * @returns 计时器相关的状态和方法
 */
export const useTimer = (gameStatus: GameStatus, startTime: number | null) => {
  const [time, setTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // 清除之前的定时器
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    // 游戏进行中时启动计时器
    if (gameStatus === GameStatus.PLAYING && startTime) {
      intervalRef.current = setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTime) / 1000);
        setTime(elapsed);
      }, 1000);
    }

    // 游戏重新开始时重置时间
    if (gameStatus === GameStatus.READY) {
      setTime(0);
    }

    // 清理函数
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [gameStatus, startTime]);

  // 格式化时间显示
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    time,
    formattedTime: formatTime(time),
    isRunning: gameStatus === GameStatus.PLAYING
  };
};