/**
 * 游戏逻辑核心算法
 * 包含棋盘初始化、地雷生成、数字计算、自动展开等核心功能
 */

import { Cell, GameConfig, Coordinate, GameState, GameStatus, Difficulty } from '@/types';
import { DIFFICULTY_CONFIGS, GAME_RULES } from './constants';

/**
 * 生成唯一的单元格ID
 */
export const generateCellId = (row: number, col: number): string => {
  return `cell-${row}-${col}`;
};

/**
 * 创建空白游戏棋盘
 * @param rows 行数
 * @param cols 列数
 * @returns 空白棋盘
 */
export const createEmptyBoard = (rows: number, cols: number): Cell[][] => {
  const board: Cell[][] = [];
  
  for (let row = 0; row < rows; row++) {
    const boardRow: Cell[] = [];
    for (let col = 0; col < cols; col++) {
      boardRow.push({
        id: generateCellId(row, col),
        row,
        col,
        isMine: false,
        isRevealed: false,
        isFlagged: false,
        isQuestionMarked: false,
        neighborMines: 0,
        isHighlighted: false
      });
    }
    board.push(boardRow);
  }
  
  return board;
};

/**
 * 验证棋盘配置是否有效
 * @param config 游戏配置
 * @returns 是否有效
 */
export const validateGameConfig = (config: GameConfig): boolean => {
  const { rows, cols, mines } = config;
  
  // 检查基本范围
  if (rows < GAME_RULES.MIN_ROWS || rows > GAME_RULES.MAX_ROWS) return false;
  if (cols < GAME_RULES.MIN_COLS || cols > GAME_RULES.MAX_COLS) return false;
  if (mines < GAME_RULES.MIN_MINES) return false;
  
  // 检查地雷密度
  const totalCells = rows * cols;
  const maxMines = Math.floor(totalCells * GAME_RULES.MAX_MINE_DENSITY);
  if (mines > maxMines) return false;
  
  // 确保有足够的空间放置地雷（考虑首次点击的安全区域）
  const safeZoneSize = Math.min(GAME_RULES.SAFE_ZONE_SIZE, Math.min(rows, cols));
  const safeZoneCells = safeZoneSize * safeZoneSize;
  if (mines >= totalCells - safeZoneCells) return false;
  
  return true;
};

/**
 * 获取指定位置周围的所有邻居坐标
 * @param row 行坐标
 * @param col 列坐标
 * @param rows 总行数
 * @param cols 总列数
 * @returns 邻居坐标数组
 */
export const getNeighbors = (
  row: number, 
  col: number, 
  rows: number, 
  cols: number
): Coordinate[] => {
  const neighbors: Coordinate[] = [];
  
  // 检查周围8个方向
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      // 跳过自己
      if (dr === 0 && dc === 0) continue;
      
      const newRow = row + dr;
      const newCol = col + dc;
      
      // 检查边界
      if (newRow >= 0 && newRow < rows && newCol >= 0 && newCol < cols) {
        neighbors.push({ row: newRow, col: newCol });
      }
    }
  }
  
  return neighbors;
};

/**
 * 验证坐标是否在棋盘范围内
 * @param row 行坐标
 * @param col 列坐标
 * @param rows 总行数
 * @param cols 总列数
 * @returns 是否有效
 */
export const isValidCoordinate = (
  row: number, 
  col: number, 
  rows: number, 
  cols: number
): boolean => {
  return row >= 0 && row < rows && col >= 0 && col < cols;
};

/**
 * 生成首次点击的安全区域坐标
 * @param clickRow 点击的行坐标
 * @param clickCol 点击的列坐标
 * @param rows 总行数
 * @param cols 总列数
 * @returns 安全区域坐标集合
 */
export const generateSafeZone = (
  clickRow: number,
  clickCol: number,
  rows: number,
  cols: number
): Set<string> => {
  const safeZone = new Set<string>();
  const radius = Math.floor(GAME_RULES.SAFE_ZONE_SIZE / 2);
  
  for (let dr = -radius; dr <= radius; dr++) {
    for (let dc = -radius; dc <= radius; dc++) {
      const row = clickRow + dr;
      const col = clickCol + dc;
      
      if (isValidCoordinate(row, col, rows, cols)) {
        safeZone.add(`${row}-${col}`);
      }
    }
  }
  
  return safeZone;
};

/**
 * 随机生成地雷位置
 * @param rows 行数
 * @param cols 列数
 * @param mineCount 地雷数量
 * @param excludeCoords 需要排除的坐标（首次点击及其周围）
 * @returns 地雷位置集合
 */
export const generateMines = (
  rows: number,
  cols: number,
  mineCount: number,
  excludeCoords: Set<string> = new Set()
): Set<string> => {
  const mines = new Set<string>();
  const totalCells = rows * cols;
  
  // 创建所有可用位置的数组
  const availablePositions: string[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const key = `${row}-${col}`;
      if (!excludeCoords.has(key)) {
        availablePositions.push(key);
      }
    }
  }
  
  // 如果可用位置不足，调整地雷数量
  const actualMineCount = Math.min(mineCount, availablePositions.length);
  
  // 使用 Fisher-Yates 洗牌算法随机选择地雷位置
  for (let i = 0; i < actualMineCount; i++) {
    const randomIndex = Math.floor(Math.random() * (availablePositions.length - i));
    const selectedPosition = availablePositions[randomIndex];
    
    mines.add(selectedPosition);
    
    // 将选中的位置与末尾交换
    [availablePositions[randomIndex], availablePositions[availablePositions.length - 1 - i]] = 
    [availablePositions[availablePositions.length - 1 - i], availablePositions[randomIndex]];
  }
  
  return mines;
};

/**
 * 在棋盘上放置地雷
 * @param board 棋盘
 * @param mines 地雷位置集合
 * @returns 更新后的棋盘
 */
export const placeMines = (board: Cell[][], mines: Set<string>): Cell[][] => {
  const newBoard = board.map(row => 
    row.map(cell => ({ ...cell }))
  );
  
  mines.forEach(mineKey => {
    const [row, col] = mineKey.split('-').map(Number);
    if (newBoard[row] && newBoard[row][col]) {
      newBoard[row][col].isMine = true;
    }
  });
  
  return newBoard;
};

/**
 * 计算每个非地雷格子周围的地雷数量
 * @param board 棋盘
 * @returns 更新后的棋盘
 */
export const calculateNeighborMines = (board: Cell[][]): Cell[][] => {
  const rows = board.length;
  const cols = board[0].length;
  const newBoard = board.map(row => 
    row.map(cell => ({ ...cell }))
  );
  
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!newBoard[row][col].isMine) {
        const neighbors = getNeighbors(row, col, rows, cols);
        const mineCount = neighbors.reduce((count, { row: nRow, col: nCol }) => {
          return count + (newBoard[nRow][nCol].isMine ? 1 : 0);
        }, 0);
        
        newBoard[row][col].neighborMines = mineCount;
      }
    }
  }
  
  return newBoard;
};

/**
 * 自动展开空白区域（递归展开周围地雷数为0的格子）
 * @param board 棋盘
 * @param startRow 起始行坐标
 * @param startCol 起始列坐标
 * @returns 更新后的棋盘
 */
export const autoRevealCells = (
  board: Cell[][],
  startRow: number,
  startCol: number
): Cell[][] => {
  const rows = board.length;
  const cols = board[0].length;
  const newBoard = board.map(row => 
    row.map(cell => ({ ...cell }))
  );
  
  const visited = new Set<string>();
  const queue: Coordinate[] = [{ row: startRow, col: startCol }];
  
  while (queue.length > 0) {
    const { row, col } = queue.shift()!;
    const key = `${row}-${col}`;
    
    // 跳过已访问的格子
    if (visited.has(key)) continue;
    visited.add(key);
    
    // 检查边界
    if (!isValidCoordinate(row, col, rows, cols)) continue;
    
    const cell = newBoard[row][col];
    
    // 跳过地雷、已翻开或已标记的格子
    if (cell.isMine || cell.isRevealed || cell.isFlagged) continue;
    
    // 翻开当前格子
    cell.isRevealed = true;
    
    // 如果是空白格子（周围没有地雷），继续展开邻居
    if (cell.neighborMines === 0) {
      const neighbors = getNeighbors(row, col, rows, cols);
      queue.push(...neighbors);
    }
  }
  
  return newBoard;
};

/**
 * 计算周围已标记的地雷数量
 * @param board 棋盘
 * @param row 行坐标
 * @param col 列坐标
 * @returns 已标记的地雷数量
 */
export const countFlaggedNeighbors = (
  board: Cell[][], 
  row: number, 
  col: number
): number => {
  const neighbors = getNeighbors(row, col, board.length, board[0].length);
  
  return neighbors.reduce((count, { row: nRow, col: nCol }) => {
    return count + (board[nRow][nCol].isFlagged ? 1 : 0);
  }, 0);
};

/**
 * 快速展开：当标记的地雷数等于周围地雷数时，自动翻开其他格子
 * @param board 棋盘
 * @param row 行坐标
 * @param col 列坐标
 * @returns 更新后的棋盘
 */
export const quickReveal = (
  board: Cell[][],
  row: number,
  col: number
): Cell[][] => {
  const cell = board[row][col];
  
  // 只有已翻开且有数字的格子才能进行快速展开
  if (!cell.isRevealed || cell.neighborMines === 0) {
    return board;
  }
  
  const flaggedCount = countFlaggedNeighbors(board, row, col);
  
  // 如果标记数不等于地雷数，不能快速展开
  if (flaggedCount !== cell.neighborMines) {
    return board;
  }
  
  let newBoard = board.map(boardRow => 
    boardRow.map(boardCell => ({ ...boardCell }))
  );
  
  // 展开所有未标记的邻居格子
  const neighbors = getNeighbors(row, col, board.length, board[0].length);
  
  for (const { row: nRow, col: nCol } of neighbors) {
    const neighborCell = newBoard[nRow][nCol];
    
    // 只展开未翻开且未标记的格子
    if (!neighborCell.isRevealed && !neighborCell.isFlagged) {
      if (neighborCell.isMine) {
        // 如果踩到地雷，游戏结束
        neighborCell.isRevealed = true;
        return newBoard;
      } else {
        // 自动展开
        newBoard = autoRevealCells(newBoard, nRow, nCol);
      }
    }
  }
  
  return newBoard;
};

/**
 * 检查游戏是否获胜
 * @param board 棋盘
 * @param totalMines 总地雷数
 * @returns 是否获胜
 */
export const checkWinCondition = (board: Cell[][], totalMines: number): boolean => {
  const rows = board.length;
  const cols = board[0].length;
  const totalCells = rows * cols;
  
  let revealedCount = 0;
  let correctFlagsCount = 0;
  
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cell = board[row][col];
      
      if (cell.isRevealed && !cell.isMine) {
        revealedCount++;
      }
      
      if (cell.isFlagged && cell.isMine) {
        correctFlagsCount++;
      }
    }
  }
  
  // 获胜条件：所有非地雷格子都被翻开
  const nonMineCells = totalCells - totalMines;
  return revealedCount === nonMineCells;
};

/**
 * 揭示所有地雷（游戏结束时使用）
 * @param board 棋盘
 * @param wrongFlags 是否显示错误标记
 * @returns 更新后的棋盘
 */
export const revealAllMines = (board: Cell[][], wrongFlags: boolean = true): Cell[][] => {
  return board.map(row =>
    row.map(cell => {
      const newCell = { ...cell };
      
      if (cell.isMine && !cell.isRevealed) {
        newCell.isRevealed = true;
      }
      
      // 标记错误的标记
      if (wrongFlags && cell.isFlagged && !cell.isMine) {
        newCell.isHighlighted = true;
      }
      
      return newCell;
    })
  );
};

/**
 * 根据难度获取游戏配置
 * @param difficulty 难度级别
 * @param customConfig 自定义配置（当难度为CUSTOM时使用）
 * @returns 游戏配置
 */
export const getGameConfig = (
  difficulty: Difficulty, 
  customConfig?: GameConfig
): GameConfig => {
  if (difficulty === Difficulty.CUSTOM && customConfig) {
    return customConfig;
  }
  
  return DIFFICULTY_CONFIGS[difficulty] || DIFFICULTY_CONFIGS[Difficulty.BEGINNER];
};

/**
 * 初始化游戏状态
 * @param difficulty 难度级别
 * @param customConfig 自定义配置
 * @returns 初始游戏状态
 */
export const initializeGameState = (
  difficulty: Difficulty,
  customConfig?: GameConfig
): GameState => {
  const config = getGameConfig(difficulty, customConfig);
  const board = createEmptyBoard(config.rows, config.cols);
  
  return {
    board,
    config,
    status: GameStatus.READY,
    difficulty,
    mineCount: config.mines,
    flagCount: 0,
    timeElapsed: 0,
    isFirstClick: true,
    revealedCount: 0,
    startTime: null
  };
};