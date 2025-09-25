import { describe, it, expect } from 'vitest';
import { 
  createEmptyBoard, 
  checkForWinner, 
  isBoardFull, 
  getLowestAvailableRow, 
  makeMove,
  ROWS,
  COLS,
  // type Player,
  // type Cell 
} from './gameLogic';

describe('createEmptyBoard', () => {
  it('should create a board with correct dimensions', () => {
    const board = createEmptyBoard();
    expect(board).toHaveLength(ROWS);
    expect(board[0]).toHaveLength(COLS);
  });

  it('should create a board filled with null values', () => {
    const board = createEmptyBoard();
    board.forEach(row => {
      row.forEach(cell => {
        expect(cell).toBeNull();
      });
    });
  });
});

describe('getLowestAvailableRow', () => {
  it('should return the lowest available row for an empty column', () => {
    const board = createEmptyBoard();
    expect(getLowestAvailableRow(board, 0)).toBe(ROWS - 1);
  });

  it('should return -1 for a full column', () => {
    const board = createEmptyBoard();
    // Fill column 0
    for (let i = 0; i < ROWS; i++) {
      board[i][0] = 'red';
    }
    expect(getLowestAvailableRow(board, 0)).toBe(-1);
  });

  it('should return correct row when column is partially filled', () => {
    const board = createEmptyBoard();
    // Fill bottom 2 rows of column 0
    board[2][0] = 'red';
    board[3][0] = 'black';
    expect(getLowestAvailableRow(board, 0)).toBe(1);
  });
});

describe('checkForWinner', () => {
  it('should return null for empty board', () => {
    const board = createEmptyBoard();
    expect(checkForWinner(board, 0, 0)).toBeNull();
  });

  it('should detect horizontal win', () => {
    const board = createEmptyBoard();
    // Create horizontal win in row 0
    board[0][0] = 'red';
    board[0][1] = 'red';
    board[0][2] = 'red';
    board[0][3] = 'red';
    
    expect(checkForWinner(board, 0, 0)).toBe('red');
    expect(checkForWinner(board, 0, 1)).toBe('red');
    expect(checkForWinner(board, 0, 2)).toBe('red');
    expect(checkForWinner(board, 0, 3)).toBe('red');
  });

  it('should detect vertical win', () => {
    const board = createEmptyBoard();
    // Create vertical win in column 0
    board[0][0] = 'black';
    board[1][0] = 'black';
    board[2][0] = 'black';
    board[3][0] = 'black';
    
    expect(checkForWinner(board, 0, 0)).toBe('black');
    expect(checkForWinner(board, 1, 0)).toBe('black');
    expect(checkForWinner(board, 2, 0)).toBe('black');
    expect(checkForWinner(board, 3, 0)).toBe('black');
  });

  it('should detect diagonal down-right win', () => {
    const board = createEmptyBoard();
    // Create diagonal win
    board[0][0] = 'red';
    board[1][1] = 'red';
    board[2][2] = 'red';
    board[3][3] = 'red';
    
    expect(checkForWinner(board, 0, 0)).toBe('red');
    expect(checkForWinner(board, 1, 1)).toBe('red');
    expect(checkForWinner(board, 2, 2)).toBe('red');
    expect(checkForWinner(board, 3, 3)).toBe('red');
  });

  it('should detect diagonal down-left win', () => {
    const board = createEmptyBoard();
    // Create diagonal win
    board[0][3] = 'black';
    board[1][2] = 'black';
    board[2][1] = 'black';
    board[3][0] = 'black';
    
    expect(checkForWinner(board, 0, 3)).toBe('black');
    expect(checkForWinner(board, 1, 2)).toBe('black');
    expect(checkForWinner(board, 2, 1)).toBe('black');
    expect(checkForWinner(board, 3, 0)).toBe('black');
  });

  it('should not detect win with only 3 in a row', () => {
    const board = createEmptyBoard();
    board[0][0] = 'red';
    board[0][1] = 'red';
    board[0][2] = 'red';
    
    expect(checkForWinner(board, 0, 0)).toBeNull();
    expect(checkForWinner(board, 0, 1)).toBeNull();
    expect(checkForWinner(board, 0, 2)).toBeNull();
  });

  it('should not detect win with mixed colors', () => {
    const board = createEmptyBoard();
    board[0][0] = 'red';
    board[0][1] = 'black';
    board[0][2] = 'red';
    board[0][3] = 'black';
    
    expect(checkForWinner(board, 0, 0)).toBeNull();
    expect(checkForWinner(board, 0, 1)).toBeNull();
    expect(checkForWinner(board, 0, 2)).toBeNull();
    expect(checkForWinner(board, 0, 3)).toBeNull();
  });
});

describe('isBoardFull', () => {
  it('should return false for empty board', () => {
    const board = createEmptyBoard();
    expect(isBoardFull(board)).toBe(false);
  });

  it('should return true for full board', () => {
    const board = createEmptyBoard();
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        board[r][c] = r % 2 === 0 ? 'red' : 'black';
      }
    }
    expect(isBoardFull(board)).toBe(true);
  });

  it('should return false for partially filled board', () => {
    const board = createEmptyBoard();
    board[0][0] = 'red';
    expect(isBoardFull(board)).toBe(false);
  });
});

describe('makeMove', () => {
  it('should successfully make a move in empty column', () => {
    const board = createEmptyBoard();
    const result = makeMove(board, 0, 'red');
    
    expect(result.success).toBe(true);
    expect(result.row).toBe(ROWS - 1);
    expect(result.newBoard[ROWS - 1][0]).toBe('red');
    expect(result.winner).toBeNull();
  });

  it('should fail to make move in full column', () => {
    const board = createEmptyBoard();
    // Fill column 0
    for (let i = 0; i < ROWS; i++) {
      board[i][0] = 'red';
    }
    
    const result = makeMove(board, 0, 'black');
    expect(result.success).toBe(false);
    expect(result.row).toBe(-1);
    expect(result.newBoard).toBe(board);
    expect(result.winner).toBeNull();
  });

  it('should detect win after move', () => {
    const board = createEmptyBoard();
    // Setup for horizontal win in row 3 (bottom row)
    board[3][0] = 'red';
    board[3][1] = 'red';
    board[3][2] = 'red';
    
    const result = makeMove(board, 3, 'red');
    
    expect(result.success).toBe(true);
    expect(result.winner).toBe('red');
    expect(result.newBoard[3][3]).toBe('red');
  });

  it('should place piece in lowest available row', () => {
    const board = createEmptyBoard();
    // Fill bottom row of column 0
    board[3][0] = 'red';
    
    const result = makeMove(board, 0, 'black');
    
    expect(result.success).toBe(true);
    expect(result.row).toBe(2);
    expect(result.newBoard[2][0]).toBe('black');
    expect(result.newBoard[3][0]).toBe('red'); // Original piece unchanged
  });
});

describe('Edge cases and integration tests', () => {
  it('should handle complex win scenarios', () => {
    const board = createEmptyBoard();
    // Create a complex board state with horizontal win setup in bottom row
    board[3][0] = 'red';
    board[2][0] = 'black';
    board[3][1] = 'red';
    board[2][1] = 'black';
    board[3][2] = 'red';
    board[2][2] = 'black';
    
    // This should create a horizontal win for red
    const result = makeMove(board, 3, 'red');
    
    expect(result.success).toBe(true);
    expect(result.winner).toBe('red');
  });

  it('should handle board bounds correctly', () => {
    const board = createEmptyBoard();
    // place pieces at edges
    const result1 = makeMove(board, 0, 'red'); // left edge
    const result2 = makeMove(board, COLS - 1, 'black'); // right edge
    
    expect(result1.success).toBe(true);
    expect(result2.success).toBe(true);
    expect(result1.newBoard[ROWS - 1][0]).toBe('red');
    expect(result2.newBoard[ROWS - 1][COLS - 1]).toBe('black');
  });
});
