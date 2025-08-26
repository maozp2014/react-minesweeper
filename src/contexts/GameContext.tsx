/**
 * 游戏状态管理Context
 * 使用React Context + useReducer管理全局游戏状态
 */

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, GameAction, Difficulty, GameStatus } from '@/types';
import { 
  initializeGameState, 
  generateMines, 
  placeMines, 
  calculateNeighborMines, 
  autoRevealCells, 
  quickReveal, 
  checkWinCondition, 
  revealAllMines,
  generateSafeZone,
  getGameConfig 
} from '@/utils/gameLogic';

// 初始状态
const initialState = initializeGameState(Difficulty.BEGINNER);

// 游戏状态Reducer
const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'START_NEW_GAME': {
      const { difficulty, config } = action.payload;
      return initializeGameState(difficulty, config);
    }

    case 'REVEAL_CELL': {
      const { row, col } = action.payload;
      
      // 游戏未开始或已结束，不处理
      if (state.status === GameStatus.WON || state.status === GameStatus.LOST) {
        return state;
      }

      const cell = state.board[row][col];
      
      // 已翻开或已标记的格子不能翻开
      if (cell.isRevealed || cell.isFlagged) {
        return state;
      }

      let newBoard = state.board.map(boardRow => 
        boardRow.map(boardCell => ({ ...boardCell }))
      );

      // 首次点击：生成地雷并开始游戏
      if (state.isFirstClick) {
        const safeZone = generateSafeZone(row, col, state.config.rows, state.config.cols);
        const mines = generateMines(
          state.config.rows, 
          state.config.cols, 
          state.config.mines, 
          safeZone
        );
        
        newBoard = placeMines(newBoard, mines);
        newBoard = calculateNeighborMines(newBoard);
        
        // 自动展开首次点击的区域
        newBoard = autoRevealCells(newBoard, row, col);
        
        return {
          ...state,
          board: newBoard,
          status: GameStatus.PLAYING,
          isFirstClick: false,
          startTime: Date.now()
        };
      }

      // 如果点击到地雷，游戏失败
      if (cell.isMine) {
        newBoard[row][col].isRevealed = true;
        newBoard = revealAllMines(newBoard);
        
        return {
          ...state,
          board: newBoard,
          status: GameStatus.LOST
        };
      }

      // 正常翻开格子
      newBoard = autoRevealCells(newBoard, row, col);
      
      // 检查是否获胜
      const hasWon = checkWinCondition(newBoard, state.config.mines);
      
      return {
        ...state,
        board: newBoard,
        status: hasWon ? GameStatus.WON : state.status
      };
    }

    case 'TOGGLE_FLAG': {
      const { row, col } = action.payload;
      
      // 游戏已结束，不处理
      if (state.status === GameStatus.WON || state.status === GameStatus.LOST) {
        return state;
      }

      const cell = state.board[row][col];
      
      // 已翻开的格子不能标记
      if (cell.isRevealed) {
        return state;
      }

      const newBoard = state.board.map((boardRow, rowIndex) =>
        boardRow.map((boardCell, colIndex) => {
          if (rowIndex === row && colIndex === col) {
            const newFlagged = !boardCell.isFlagged;
            return {
              ...boardCell,
              isFlagged: newFlagged,
              isQuestionMarked: false // 取消问号标记
            };
          }
          return boardCell;
        })
      );

      // 更新标记计数
      const flagCount = newBoard.flat().filter(cell => cell.isFlagged).length;

      return {
        ...state,
        board: newBoard,
        flagCount
      };
    }

    case 'TOGGLE_QUESTION': {
      const { row, col } = action.payload;
      
      // 游戏已结束，不处理
      if (state.status === GameStatus.WON || state.status === GameStatus.LOST) {
        return state;
      }

      const cell = state.board[row][col];
      
      // 已翻开的格子不能标记
      if (cell.isRevealed) {
        return state;
      }

      const newBoard = state.board.map((boardRow, rowIndex) =>
        boardRow.map((boardCell, colIndex) => {
          if (rowIndex === row && colIndex === col) {
            return {
              ...boardCell,
              isQuestionMarked: !boardCell.isQuestionMarked,
              isFlagged: false // 取消旗帜标记
            };
          }
          return boardCell;
        })
      );

      // 更新标记计数
      const flagCount = newBoard.flat().filter(cell => cell.isFlagged).length;

      return {
        ...state,
        board: newBoard,
        flagCount
      };
    }

    case 'REVEAL_NEIGHBORS': {
      const { row, col } = action.payload;
      
      // 游戏已结束，不处理
      if (state.status === GameStatus.WON || state.status === GameStatus.LOST) {
        return state;
      }

      let newBoard = quickReveal(state.board, row, col);
      
      // 检查是否踩到地雷
      const hitMine = newBoard.some(boardRow => 
        boardRow.some(cell => cell.isMine && cell.isRevealed)
      );

      if (hitMine) {
        newBoard = revealAllMines(newBoard);
        return {
          ...state,
          board: newBoard,
          status: GameStatus.LOST
        };
      }

      // 检查是否获胜
      const hasWon = checkWinCondition(newBoard, state.config.mines);
      
      return {
        ...state,
        board: newBoard,
        status: hasWon ? GameStatus.WON : state.status
      };
    }

    case 'PAUSE_GAME':
      return {
        ...state,
        status: state.status === GameStatus.PLAYING ? GameStatus.PAUSED : state.status
      };

    case 'RESUME_GAME':
      return {
        ...state,
        status: state.status === GameStatus.PAUSED ? GameStatus.PLAYING : state.status
      };

    case 'UPDATE_TIMER': {
      const { time } = action.payload;
      return {
        ...state,
        timeElapsed: time
      };
    }

    case 'GAME_WON':
      return {
        ...state,
        status: GameStatus.WON
      };

    case 'GAME_LOST':
      return {
        ...state,
        status: GameStatus.LOST
      };

    case 'RESET_GAME':
      return initializeGameState(state.difficulty);

    default:
      return state;
  }
};

// Context类型定义
interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  // 便捷方法
  startNewGame: (difficulty: Difficulty, customConfig?: any) => void;
  revealCell: (row: number, col: number) => void;
  toggleFlag: (row: number, col: number) => void;
  toggleQuestion: (row: number, col: number) => void;
  revealNeighbors: (row: number, col: number) => void;
  pauseGame: () => void;
  resumeGame: () => void;
  resetGame: () => void;
}

// 创建Context
const GameContext = createContext<GameContextType | undefined>(undefined);

// Provider组件
interface GameProviderProps {
  children: ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // 便捷方法
  const startNewGame = (difficulty: Difficulty, customConfig?: any) => {
    const config = getGameConfig(difficulty, customConfig);
    dispatch({ 
      type: 'START_NEW_GAME', 
      payload: { difficulty, config } 
    });
  };

  const revealCell = (row: number, col: number) => {
    dispatch({ type: 'REVEAL_CELL', payload: { row, col } });
  };

  const toggleFlag = (row: number, col: number) => {
    dispatch({ type: 'TOGGLE_FLAG', payload: { row, col } });
  };

  const toggleQuestion = (row: number, col: number) => {
    dispatch({ type: 'TOGGLE_QUESTION', payload: { row, col } });
  };

  const revealNeighbors = (row: number, col: number) => {
    dispatch({ type: 'REVEAL_NEIGHBORS', payload: { row, col } });
  };

  const pauseGame = () => {
    dispatch({ type: 'PAUSE_GAME' });
  };

  const resumeGame = () => {
    dispatch({ type: 'RESUME_GAME' });
  };

  const resetGame = () => {
    dispatch({ type: 'RESET_GAME' });
  };

  const value: GameContextType = {
    state,
    dispatch,
    startNewGame,
    revealCell,
    toggleFlag,
    toggleQuestion,
    revealNeighbors,
    pauseGame,
    resumeGame,
    resetGame
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};

// Hook来使用GameContext
export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

export default GameContext;