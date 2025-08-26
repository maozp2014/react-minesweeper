/**
 * RestartButton 重新开始按钮组件
 * 显示游戏状态并提供重新开始功能
 */

import React, { memo } from 'react';
import { useGameLogic } from '@/hooks/useGameLogic';
import { GameStatus } from '@/types';

const RestartButton: React.FC = () => {
  const { gameStatus, handleRestart } = useGameLogic();

  // 根据游戏状态显示不同的表情
  const getEmoji = (status: GameStatus): string => {
    switch (status) {
      case GameStatus.READY:
        return '😊';
      case GameStatus.PLAYING:
        return '😐';
      case GameStatus.WON:
        return '😎';
      case GameStatus.LOST:
        return '😵';
      case GameStatus.PAUSED:
        return '😴';
      default:
        return '😊';
    }
  };

  // 获取按钮提示文本
  const getTitle = (status: GameStatus): string => {
    switch (status) {
      case GameStatus.READY:
        return '点击开始游戏';
      case GameStatus.PLAYING:
        return '重新开始游戏';
      case GameStatus.WON:
        return '恭喜获胜！点击重新开始';
      case GameStatus.LOST:
        return '游戏失败，点击重新开始';
      case GameStatus.PAUSED:
        return '游戏已暂停，点击重新开始';
      default:
        return '重新开始游戏';
    }
  };

  return (
    <button
      className={`restart-button restart-button--${gameStatus}`}
      onClick={handleRestart}
      title={getTitle(gameStatus)}
      aria-label="重新开始游戏"
    >
      <span className="restart-button__emoji">{getEmoji(gameStatus)}</span>
    </button>
  );
};

export default memo(RestartButton);