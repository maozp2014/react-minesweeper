/**
 * 游戏逻辑相关的自定义Hooks
 */

import { useCallback, useMemo } from 'react';
import { useGame } from '@/contexts/GameContext';
import { GameStatus, Cell, Difficulty } from '@/types';

/**
 * 游戏逻辑Hook
 * 提供游戏相关的便捷方法和计算属性
 */
export const useGameLogic = () => {
  const { state, revealCell, toggleFlag, revealNeighbors, startNewGame, resetGame } = useGame();

  // 计算剩余地雷数
  const remainingMines = useMemo(() => {
    return Math.max(0, state.mineCount - state.flagCount);
  }, [state.mineCount, state.flagCount]);

  // 计算已翻开的格子数
  const revealedCount = useMemo(() => {
    return state.board.flat().filter(cell => cell.isRevealed && !cell.isMine).length;
  }, [state.board]);

  // 计算总的非地雷格子数
  const totalSafeCells = useMemo(() => {
    return state.config.rows * state.config.cols - state.config.mines;
  }, [state.config]);

  // 计算游戏进度百分比
  const progress = useMemo(() => {
    if (totalSafeCells === 0) return 0;
    return Math.round((revealedCount / totalSafeCells) * 100);
  }, [revealedCount, totalSafeCells]);

  // 处理单元格点击
  const handleCellClick = useCallback((cell: Cell, event: React.MouseEvent) => {
    event.preventDefault();
    
    // 左键点击：翻开格子
    if (event.button === 0) {
      revealCell(cell.row, cell.col);
    }
    // 右键点击：标记/取消标记
    else if (event.button === 2) {
      toggleFlag(cell.row, cell.col);
    }
  }, [revealCell, toggleFlag]);

  // 处理双击（快速展开）
  const handleCellDoubleClick = useCallback((cell: Cell) => {
    if (cell.isRevealed && cell.neighborMines > 0) {
      revealNeighbors(cell.row, cell.col);
    }
  }, [revealNeighbors]);

  // 处理右键菜单
  const handleContextMenu = useCallback((cell: Cell, event: React.MouseEvent) => {
    event.preventDefault();
    toggleFlag(cell.row, cell.col);
  }, [toggleFlag]);

  // 处理长按（移动端）
  const handleCellLongPress = useCallback((cell: Cell) => {
    toggleFlag(cell.row, cell.col);
  }, [toggleFlag]);

  // 开始新游戏
  const handleNewGame = useCallback((difficulty: Difficulty) => {
    startNewGame(difficulty);
  }, [startNewGame]);

  // 重新开始当前游戏
  const handleRestart = useCallback(() => {
    resetGame();
  }, [resetGame]);

  // 检查游戏是否结束
  const isGameOver = useMemo(() => {
    return state.status === GameStatus.WON || state.status === GameStatus.LOST;
  }, [state.status]);

  // 检查游戏是否进行中
  const isGamePlaying = useMemo(() => {
    return state.status === GameStatus.PLAYING;
  }, [state.status]);

  // 检查游戏是否获胜
  const isGameWon = useMemo(() => {
    return state.status === GameStatus.WON;
  }, [state.status]);

  // 检查游戏是否失败
  const isGameLost = useMemo(() => {
    return state.status === GameStatus.LOST;
  }, [state.status]);

  // 获取单元格显示文本
  const getCellDisplayText = useCallback((cell: Cell): string => {
    if (!cell.isRevealed) {
      if (cell.isFlagged) return '🚩';
      if (cell.isQuestionMarked) return '?';
      return '';
    }
    
    if (cell.isMine) return '💣';
    if (cell.neighborMines === 0) return '';
    return cell.neighborMines.toString();
  }, []);

  // 获取单元格CSS类名
  const getCellClassName = useCallback((cell: Cell): string => {
    const classes = ['cell'];
    
    if (!cell.isRevealed) {
      classes.push('cell--hidden');
      if (cell.isFlagged) classes.push('cell--flagged');
      if (cell.isQuestionMarked) classes.push('cell--questioned');
    } else {
      classes.push('cell--revealed');
      if (cell.isMine) {
        classes.push('cell--mine');
      } else if (cell.neighborMines > 0) {
        classes.push(`cell--number-${cell.neighborMines}`);
      }
    }
    
    if (cell.isHighlighted) classes.push('cell--highlighted');
    
    return classes.join(' ');
  }, []);

  return {
    // 游戏状态
    gameState: state,
    gameStatus: state.status,
    board: state.board,
    config: state.config,
    difficulty: state.difficulty,
    
    // 计算属性
    remainingMines,
    revealedCount,
    totalSafeCells,
    progress,
    isGameOver,
    isGamePlaying,
    isGameWon,
    isGameLost,
    
    // 事件处理
    handleCellClick,
    handleCellDoubleClick,
    handleContextMenu,
    handleCellLongPress,
    handleNewGame,
    handleRestart,
    
    // 工具方法
    getCellDisplayText,
    getCellClassName
  };
};