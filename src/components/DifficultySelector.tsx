/**
 * DifficultySelector 难度选择器组件
 * 提供难度选择功能
 */

import React, { memo } from 'react';
import { Difficulty } from '@/types';
import { useGameLogic } from '@/hooks/useGameLogic';

const DifficultySelector: React.FC = () => {
  const { difficulty, handleNewGame } = useGameLogic();

  // 难度选项配置
  const difficultyOptions = [
    {
      value: Difficulty.BEGINNER,
      label: '初级',
      description: '9×9 格子，10 个地雷'
    },
    {
      value: Difficulty.INTERMEDIATE,
      label: '中级',
      description: '16×16 格子，40 个地雷'
    },
    {
      value: Difficulty.EXPERT,
      label: '高级',
      description: '16×30 格子，99 个地雷'
    }
  ];

  // 处理难度改变
  const handleDifficultyChange = (newDifficulty: Difficulty) => {
    if (newDifficulty !== difficulty) {
      handleNewGame(newDifficulty);
    }
  };

  return (
    <div className="difficulty-selector">
      <label className="difficulty-selector__label">难度：</label>
      <div className="difficulty-selector__options">
        {difficultyOptions.map((option) => (
          <button
            key={option.value}
            className={`difficulty-selector__option ${
              difficulty === option.value ? 'difficulty-selector__option--active' : ''
            }`}
            onClick={() => handleDifficultyChange(option.value)}
            title={option.description}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default memo(DifficultySelector);