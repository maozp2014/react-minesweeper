/**
 * Cell 单元格组件
 * 扫雷游戏中的基本单元格
 */

import React, { memo } from 'react';
import { Cell as CellType } from '@/types';
import { useGameLogic } from '@/hooks/useGameLogic';
import { useLongPress } from '@/hooks/useLongPress';

interface CellProps {
  cell: CellType;
  onCellClick?: (cell: CellType, event: React.MouseEvent) => void;
  onCellDoubleClick?: (cell: CellType) => void;
  onCellLongPress?: (cell: CellType) => void;
}

const Cell: React.FC<CellProps> = ({ 
  cell, 
  onCellClick, 
  onCellDoubleClick, 
  onCellLongPress 
}) => {
  const { getCellDisplayText, getCellClassName } = useGameLogic();

  // 长按手势处理
  const longPressProps = useLongPress({
    onLongPress: () => onCellLongPress?.(cell),
    onShortPress: () => {
      // 短按时模拟左键点击
      const event = { button: 0, preventDefault: () => {} } as React.MouseEvent;
      onCellClick?.(cell, event);
    },
    delay: 500
  });

  // 处理点击事件
  const handleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    onCellClick?.(cell, event);
  };

  // 处理双击事件
  const handleDoubleClick = (event: React.MouseEvent) => {
    event.preventDefault();
    onCellDoubleClick?.(cell);
  };

  // 处理右键菜单
  const handleContextMenu = (event: React.MouseEvent) => {
    event.preventDefault();
    // 右键相当于标记操作
    const rightClickEvent = { 
      button: 2, 
      preventDefault: () => {} 
    } as React.MouseEvent;
    onCellClick?.(cell, rightClickEvent);
  };

  const displayText = getCellDisplayText(cell);
  const className = getCellClassName(cell);

  return (
    <button
      className={className}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onContextMenu={handleContextMenu}
      {...longPressProps}
      aria-label={`Cell ${cell.row + 1}, ${cell.col + 1}`}
      disabled={cell.isRevealed && !cell.isMine}
    >
      <span className="cell__content">
        {displayText}
      </span>
    </button>
  );
};

export default memo(Cell);