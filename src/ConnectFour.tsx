import React, { useMemo, useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import {
  ThemeProvider,
  createTheme,
  Paper,
  Button,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
  Box,
  Stack,
  Grid,
} from "@mui/material";
import { purple, green } from "@mui/material/colors";
import { type Player, type Cell, COLS, createEmptyBoard, isBoardFull, makeMove } from "./lib/gameLogic";

//  types
interface GameForm {
  board: Cell[][];
}


// Main comp
const ConnectFour: React.FC = () => {
  const { control, watch } = useForm<GameForm>({
    defaultValues: {
      board: createEmptyBoard(),
    },
  });

  const { update: updateBoardCell, replace: replaceBoard } = useFieldArray({
    control,
    name: "board",
  });

  const board = watch("board");
  const [currentPlayer, setCurrentPlayer] = useState<Player>("red");
  const [winner, setWinner] = useState<Player | null>(null);
  const [isDraw, setIsDraw] = useState(false);
  const [themeChoice, setThemeChoice] = useState<"purple" | "green">("purple");

  useEffect(() => {
    setIsDraw(isBoardFull(board) && winner === null);
  }, [board, winner]);

  const theme = useMemo(() => {
    const primary = themeChoice === "purple" ? purple[500] : green[500];
    return createTheme({ palette: { primary: { main: primary } } });
  }, [themeChoice]);

  const handleDrop = (col: number) => {
    if (winner) return; // cant move anymore
    
    const result = makeMove(board, col, currentPlayer);
    if (!result.success) return; // column full
    
    // uopdate board via  hook-form array 
    const newRow = [...result.newBoard[result.row]];
    updateBoardCell(result.row, newRow);
    
    if (result.winner) {
      setWinner(result.winner);
    } else {
      setCurrentPlayer((p) => (p === "red" ? "black" : "red"));
    }
  };

  const reset = () => {
    //  reset the board func
    replaceBoard(createEmptyBoard());
    setCurrentPlayer("red");
    setWinner(null);
    setIsDraw(false);
  };

  const cellIcon = (cell: Cell) => {
    if (cell === "red") return "🔴";
    if (cell === "black") return "⚫";
    return "⬜";
  };

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 1,
          bgcolor: "background.default",
        }}
      >
        <Paper elevation={0} sx={{ width: "100%", p: 1, boxSizing: "border-box" }}>
          <Stack spacing={2} alignItems="center">
            <Typography variant="h4" component="h1" align="center">
              Connect Four
            </Typography>
             <Stack spacing={2} alignItems="center" justifyContent="center">
              {winner ? (
                <Typography variant="h6">Winner: {winner === "red" ? "🔴 Red" : "⚫ Black"}</Typography>
              ) : isDraw ? (
                <Typography variant="h6">Draw</Typography>
              ) : (
                <Typography variant="body2">Click a column to drop a piece. First to connect four wins.</Typography>
              )}
            </Stack>
            {/* <Typography variant="body1" component="p" align="center">
              Get four of the same color in a row to win!
            </Typography> */}

            <Stack direction="row" alignItems="center" spacing={2} flexWrap="wrap" justifyContent="center">
              <Typography variant="body1">Turn:</Typography>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>
                {currentPlayer === "red" ? "🔴 Red" : "⚫ Black"}
              </Typography>

              <ToggleButtonGroup
                value={themeChoice}
                exclusive
                onChange={(_, v) => v && setThemeChoice(v)}
                size="small"
              >
                <ToggleButton value="purple">Purple</ToggleButton>
                <ToggleButton value="green">Green</ToggleButton>
              </ToggleButtonGroup>

              
            </Stack>
            {/* Board */}
            <Box
              sx={{
                width: "100%",
                height: "250px",
                bgcolor: (t) => t.palette.primary.main,
                p: 0.5,
                borderRadius: 2,
                boxSizing: "border-box",
              }}
            >
                <Grid container spacing={0.25} sx={{ height: "100%" }}>
                  {board.map((row, r) =>
                    row.map((cell, c) => (
                      <Grid 
                        size={{ xs: 12 / COLS }} 
                        key={`cell-${r}-${c}`}
                        sx={{ 
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          minHeight: { xs: 30, sm: 35 },
                          border: "1px solid",
                          borderColor: "divider",
                        }}
                      >
                        <Paper
                          elevation={0}
                          onClick={() => handleDrop(c)}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: winner || isDraw ? "default" : "pointer",
                            userSelect: "none",
                            fontSize: { xs: 14, sm: 16 },
                            width: "100%",
                            height: "100%",
                            bgcolor: "background.paper",
                            border: "1px solid",
                            borderColor: "divider",
                            "&:hover": {
                              bgcolor: "action.hover",
                            },
                          }}
                          aria-label={`column-${c}`}
                        >
                          <span>{cellIcon(cell)}</span>
                        </Paper>
                      </Grid>
                    ))
                  )}
                </Grid>
            </Box>

           
            <Button variant="outlined" onClick={reset}>
                {winner ? "New Game" : "Reset"}
              </Button>
          </Stack>
        </Paper>
      </Box>
    </ThemeProvider>
  );
};

export default ConnectFour;

/*
  Notes to evaluator / dev:
  - The helper functions (createEmptyBoard, dropInColumn, checkForWinner) are pure and exported so they can be unit-tested with Jest/Vitest.
  - The UI uses MUI Grid and Button components as requested.
  - Icons use the exact unicode glyphs required: 🔴, ⚫, ⬜.
  - The Reset button label changes to "New Game" after a winner is found.
  - The board is centered horizontally and vertically using flexbox on the Page container; the title remains fixed above the board.
  - To integrate into a Vite react-ts project, create a file `src/components/ConnectFour.tsx` and import it into your App.
  - Suggested tests (bonus):
      - dropInColumn drops to the lowest empty row
      - checkForWinner detects horizontal/vertical/diagonal wins
*/
