/**
 * GameHeader 游戏头部组件
 * 包含计时器、地雷计数器、重新开始按钮等
 */

import React, { memo } from 'react';
import Timer from './Timer';
import MineCounter from './MineCounter';
import RestartButton from './RestartButton';
import DifficultySelector from './DifficultySelector';

const GameHeader: React.FC = () => {
  return (
    <div className="game-header">
      <div className="game-header__top">
        <DifficultySelector />
      </div>
      <div className="game-header__bottom">
        <div className="game-header__left">
          <MineCounter />
        </div>
        <div className="game-header__center">
          <RestartButton />
        </div>
        <div className="game-header__right">
          <Timer />
        </div>
      </div>
    </div>
  );
};

export default memo(GameHeader);