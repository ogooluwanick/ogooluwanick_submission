import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import ConnectFour from "./ConnectFour";

const theme = createTheme({
  palette: {
    primary: { main: "#9c27b0" }, // Purple 500
    secondary: { main: "#4caf50" }, // Green 500
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ConnectFour />
    </ThemeProvider>
  );
}

export default App;
