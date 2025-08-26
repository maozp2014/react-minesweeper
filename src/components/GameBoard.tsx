/**
 * GameBoard 游戏棋盘组件
 * 渲染整个扫雷游戏棋盘
 */

import React, { memo } from 'react';
import Cell from './Cell';
import { useGameLogic } from '@/hooks/useGameLogic';

const GameBoard: React.FC = () => {
  const { 
    board, 
    config,
    handleCellClick, 
    handleCellDoubleClick, 
    handleCellLongPress 
  } = useGameLogic();

  return (
    <div 
      className="game-board"
      style={{
        gridTemplateColumns: `repeat(${config.cols}, 1fr)`,
        gridTemplateRows: `repeat(${config.rows}, 1fr)`
      }}
    >
      {board.map((row) =>
        row.map((cell) => (
          <Cell
            key={cell.id}
            cell={cell}
            onCellClick={handleCellClick}
            onCellDoubleClick={handleCellDoubleClick}
            onCellLongPress={handleCellLongPress}
          />
        ))
      )}
    </div>
  );
};

export default memo(GameBoard);