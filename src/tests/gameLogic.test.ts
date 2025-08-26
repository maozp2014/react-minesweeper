/**
 * 游戏逻辑测试
 */

import { describe, it, expect } from 'vitest';
import { 
  createEmptyBoard, 
  generateMines, 
  placeMines, 
  calculateNeighborMines,
  validateGameConfig,
  checkWinCondition 
} from '@/utils/gameLogic';
import { GameConfig } from '@/types';
import { DIFFICULTY_CONFIGS } from '@/utils/constants';

describe('游戏逻辑测试', () => {
  describe('棋盘创建', () => {
    it('应该创建正确尺寸的空白棋盘', () => {
      const board = createEmptyBoard(9, 9);
      expect(board).toHaveLength(9);
      expect(board[0]).toHaveLength(9);
      
      // 检查所有单元格初始状态
      board.forEach((row, rowIndex) => {
        row.forEach((cell, colIndex) => {
          expect(cell.row).toBe(rowIndex);
          expect(cell.col).toBe(colIndex);
          expect(cell.isMine).toBe(false);
          expect(cell.isRevealed).toBe(false);
          expect(cell.isFlagged).toBe(false);
          expect(cell.neighborMines).toBe(0);
        });
      });
    });
  });

  describe('地雷生成', () => {
    it('应该生成正确数量的地雷', () => {
      const mines = generateMines(9, 9, 10);
      expect(mines.size).toBe(10);
      
      // 检查地雷位置格式
      mines.forEach(mine => {
        expect(mine).toMatch(/^\d+-\d+$/);
      });
    });

    it('应该避免在排除区域放置地雷', () => {
      const excludeCoords = new Set(['4-4', '4-5', '5-4', '5-5']);
      const mines = generateMines(9, 9, 10, excludeCoords);
      
      excludeCoords.forEach(coord => {
        expect(mines.has(coord)).toBe(false);
      });
    });
  });

  describe('地雷放置', () => {
    it('应该正确在棋盘上放置地雷', () => {
      const board = createEmptyBoard(3, 3);
      const mines = new Set(['0-0', '1-1', '2-2']);
      const newBoard = placeMines(board, mines);
      
      expect(newBoard[0][0].isMine).toBe(true);
      expect(newBoard[1][1].isMine).toBe(true);
      expect(newBoard[2][2].isMine).toBe(true);
      expect(newBoard[0][1].isMine).toBe(false);
    });
  });

  describe('邻居地雷计算', () => {
    it('应该正确计算邻居地雷数量', () => {
      const board = createEmptyBoard(3, 3);
      const mines = new Set(['0-0', '0-2']);
      const boardWithMines = placeMines(board, mines);
      const finalBoard = calculateNeighborMines(boardWithMines);
      
      // 中间格子应该有2个邻居地雷
      expect(finalBoard[0][1].neighborMines).toBe(2);
      // 角落格子应该有1个邻居地雷
      expect(finalBoard[1][0].neighborMines).toBe(1);
      expect(finalBoard[1][2].neighborMines).toBe(1);
    });
  });

  describe('游戏配置验证', () => {
    it('应该验证标准难度配置', () => {
      Object.values(DIFFICULTY_CONFIGS).forEach(config => {
        expect(validateGameConfig(config)).toBe(true);
      });
    });

    it('应该拒绝无效配置', () => {
      const invalidConfigs: GameConfig[] = [
        { rows: 2, cols: 2, mines: 1 }, // 太小
        { rows: 10, cols: 10, mines: 90 }, // 地雷太多
        { rows: 0, cols: 0, mines: 0 }, // 无效尺寸
      ];

      invalidConfigs.forEach(config => {
        expect(validateGameConfig(config)).toBe(false);
      });
    });
  });

  describe('获胜条件检查', () => {
    it('应该正确检测获胜条件', () => {
      const board = createEmptyBoard(3, 3);
      const mines = new Set(['0-0']);
      const boardWithMines = placeMines(board, mines);
      
      // 翻开所有非地雷格子
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
          if (!boardWithMines[row][col].isMine) {
            boardWithMines[row][col].isRevealed = true;
          }
        }
      }
      
      expect(checkWinCondition(boardWithMines, 1)).toBe(true);
    });

    it('未完成游戏应该返回false', () => {
      const board = createEmptyBoard(3, 3);
      const mines = new Set(['0-0']);
      const boardWithMines = placeMines(board, mines);
      
      // 只翻开一个格子
      boardWithMines[1][1].isRevealed = true;
      
      expect(checkWinCondition(boardWithMines, 1)).toBe(false);
    });
  });
});