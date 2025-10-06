import React, { useState, useCallback, useMemo } from 'react';
import { WordPlacement, Cell } from '../../types.ts';

interface GameGridProps {
  grid: string[][];
  wordPlacements: WordPlacement[];
  onWordFound: (word: string) => void;
  foundWords: string[];
}

const GameGrid: React.FC<GameGridProps> = ({ grid, wordPlacements, onWordFound, foundWords }) => {
  const [isSelecting, setIsSelecting] = useState(false);
  const [selection, setSelection] = useState<Cell[]>([]);

  const foundCells = useMemo(() => {
    const cells = new Set<string>();
    wordPlacements
        .filter(p => foundWords.includes(p.word))
        .forEach(p => {
            const dx = Math.sign(p.end.col - p.start.col);
            const dy = Math.sign(p.end.row - p.start.row);
            let { row, col } = p.start;
            for (let i = 0; i < p.word.length; i++) {
                cells.add(`${row}-${col}`);
                row += dy;
                col += dx;
            }
        });
    return cells;
  }, [foundWords, wordPlacements]);

  const isCellInSelection = (row: number, col: number) => {
    return selection.some(cell => cell.row === row && cell.col === col);
  };
  
  const isCellFound = (row: number, col: number) => {
      return foundCells.has(`${row}-${col}`);
  }

  const handleInteractionStart = (row: number, col: number) => {
    if(isCellFound(row, col)) return;
    setIsSelecting(true);
    setSelection([{ row, col }]);
  };

  const handleInteractionMove = (row: number, col: number) => {
    if (!isSelecting || isCellFound(row, col)) return;
    
    if (selection.length > 0) {
        const firstCell = selection[0];
        const newSelection: Cell[] = [firstCell];
        const dirX = Math.sign(col - firstCell.col);
        const dirY = Math.sign(row - firstCell.row);
        const distance = Math.max(Math.abs(row - firstCell.row), Math.abs(col - firstCell.col));

        for (let i = 1; i <= distance; i++) {
            newSelection.push({ row: firstCell.row + i * dirY, col: firstCell.col + i * dirX });
        }
        setSelection(newSelection);
    }
  };
  
  const validateSelection = useCallback(() => {
    if (selection.length < 2) return;
    
    let selectedWord = selection.map(cell => grid[cell.row][cell.col]).join('');
    let reversedSelectedWord = selectedWord.split('').reverse().join('');

    for (const placement of wordPlacements) {
        if (placement.word === selectedWord || placement.word === reversedSelectedWord) {
             if (!foundWords.includes(placement.word)) {
                onWordFound(placement.word);
             }
             break;
        }
    }

  }, [selection, grid, wordPlacements, onWordFound, foundWords]);


  const handleInteractionEnd = () => {
    if (!isSelecting) return;
    validateSelection();
    setIsSelecting(false);
    setSelection([]);
  };

  return (
    <div 
        className="bg-white/90 p-3 md:p-4 rounded-2xl shadow-lg touch-none"
        onMouseUp={handleInteractionEnd}
        onMouseLeave={handleInteractionEnd}
        onTouchEnd={handleInteractionEnd}
    >
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${grid.length}, minmax(0, 1fr))` }}>
        {grid.map((row, rowIndex) =>
          row.map((letter, colIndex) => {
            const inSelection = isCellInSelection(rowIndex, colIndex);
            const isFound = isCellFound(rowIndex, colIndex);
            
            let cellClasses = 'w-9 h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 flex items-center justify-center font-bold text-lg md:text-xl lg:text-2xl rounded-lg transition-all duration-200 cursor-pointer select-none ';
            
            if (isFound) {
                cellClasses += 'bg-lime-400 text-white scale-105 shadow-md';
            } else if (inSelection) {
                cellClasses += 'bg-amber-400 text-white scale-110 shadow-lg';
            } else {
                cellClasses += 'bg-sky-100 text-sky-800 hover:bg-sky-200';
            }

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={cellClasses}
                onMouseDown={() => handleInteractionStart(rowIndex, colIndex)}
                onMouseEnter={() => handleInteractionMove(rowIndex, colIndex)}
                onTouchStart={(e) => {
                    e.preventDefault();
                    handleInteractionStart(rowIndex, colIndex);
                }}
                onTouchMove={(e) => {
                    e.preventDefault();
                    const touch = e.touches[0];
                    const element = document.elementFromPoint(touch.clientX, touch.clientY);
                    if (element) {
                        const row = parseInt(element.getAttribute('data-row') || '-1', 10);
                        const col = parseInt(element.getAttribute('data-col') || '-1', 10);
                        if (row !== -1 && col !== -1) {
                            handleInteractionMove(row, col);
                        }
                    }
                }}
                data-row={rowIndex}
                data-col={colIndex}
              >
                {letter}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default GameGrid;