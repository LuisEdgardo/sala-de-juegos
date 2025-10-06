import { Difficulty, Cell, WordPlacement } from '../types.ts';

const directions = [
  { x: 1, y: 0 },   // Horizontal
  { x: 0, y: 1 },   // Vertical
  { x: 1, y: 1 },   // Diagonal down-right
  { x: -1, y: 1 },  // Diagonal down-left
  { x: -1, y: 0 },  // Horizontal reverse
  { x: 0, y: -1 },  // Vertical reverse
  { x: -1, y: -1 }, // Diagonal up-left
  { x: 1, y: -1 },  // Diagonal up-right
];

const canPlaceWord = (grid: (string|null)[][], word: string, row: number, col: number, dir: { x: number, y: number }): boolean => {
  const size = grid.length;
  for (let i = 0; i < word.length; i++) {
    const newRow = row + i * dir.y;
    const newCol = col + i * dir.x;

    if (newRow < 0 || newRow >= size || newCol < 0 || newCol >= size) {
      return false; // Out of bounds
    }
    const cell = grid[newRow][newCol];
    if (cell !== null && cell !== word[i]) {
      return false; // Collision with another word
    }
  }
  return true;
};

const placeWord = (grid: (string|null)[][], word: string, row: number, col: number, dir: { x: number, y: number }): WordPlacement => {
    const start: Cell = { row, col };
    for (let i = 0; i < word.length; i++) {
        const newRow = row + i * dir.y;
        const newCol = col + i * dir.x;
        grid[newRow][newCol] = word[i];
    }
    const end: Cell = {
        row: row + (word.length - 1) * dir.y,
        col: col + (word.length - 1) * dir.x
    };
    return { word, start, end };
};


export const generateWordSearch = (words: string[], difficulty: Difficulty): { grid: string[][], placements: WordPlacement[] } => {
  const size = difficulty;
  const grid: (string|null)[][] = Array.from({ length: size }, () => Array(size).fill(null));
  const placements: WordPlacement[] = [];

  const sortedWords = [...words].sort((a, b) => b.length - a.length);

  for (const word of sortedWords) {
    let placed = false;
    let attempts = 0;
    while (!placed && attempts < 100) {
      const dir = directions[Math.floor(Math.random() * directions.length)];
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);

      if (canPlaceWord(grid, word, row, col, dir)) {
        placements.push(placeWord(grid, word, row, col, dir));
        placed = true;
      }
      attempts++;
    }
    if (!placed) {
        console.warn(`Could not place word: ${word}`);
    }
  }

  const finalGrid: string[][] = grid.map(row =>
    row.map(cell => {
      if (cell === null) {
        const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        return alphabet[Math.floor(Math.random() * alphabet.length)];
      }
      return cell;
    })
  );

  return { grid: finalGrid, placements };
};