export type Player = "red" | "black";
export type Cell = Player | null;

// game constant s
export const ROWS = 4;
export const COLS = 4;

// my helper funcs
export const createEmptyBoard = (): Cell[][] => 
  Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => null));

export const checkForWinner = (board: Cell[][], lastRow: number, lastCol: number): Player | null => {
  const player = board[lastRow][lastCol];
  if (!player) return null;

  const directions = [
    { dr: 0, dc: 1 }, // |
    { dr: 1, dc: 0 }, // -
    { dr: 1, dc: 1 }, // diag down-right
    { dr: 1, dc: -1 }, // diag down-left
  ];

  const inBounds = (r: number, c: number) => r >= 0 && r < ROWS && c >= 0 && c < COLS;

  for (const { dr, dc } of directions) {
    let count = 1;
    // forward
    for (let step = 1; ; step++) {
      const r = lastRow + dr * step;
      const c = lastCol + dc * step;
      if (!inBounds(r, c) || board[r][c] !== player) break;
      count++;
    }
    // backward
    for (let step = 1; ; step++) {
      const r = lastRow - dr * step;
      const c = lastCol - dc * step;
      if (!inBounds(r, c) || board[r][c] !== player) break;
      count++;
    }
    if (count >= 4) return player;
  }
  return null;
};

export const isBoardFull = (board: Cell[][]): boolean => 
  board.every((row) => row.every((cell) => cell !== null));

export const getLowestAvailableRow = (board: Cell[][], col: number): number => {
  for (let r = ROWS - 1; r >= 0; r--) {
    if (board[r][col] === null) {
      return r;
    }
  }
  return -1; // col full
};

export const makeMove = (board: Cell[][], col: number, player: Player): { 
  success: boolean; 
  newBoard: Cell[][]; 
  row: number; 
  winner: Player | null 
} => {
  const row = getLowestAvailableRow(board, col);
  if (row === -1) {
    return { success: false, newBoard: board, row: -1, winner: null };
  }

  const newBoard = board.map((boardRow, rowIndex) => 
    rowIndex === row ? boardRow.map((cell, colIndex) => colIndex === col ? player : cell) : boardRow
  );

  const winner = checkForWinner(newBoard, row, col);
  return { success: true, newBoard, row, winner };
};
