import { useState } from "react";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import Calculator from "./components/Calculator";
import ThemeToggle from "./components/ThemeToggle";

export default function App() {

  const [darkMode, setDarkMode] = useState(true);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
      <Calculator />
    </ThemeProvider>
  );
}
