import { IconButton } from "@mui/material";

export default function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <IconButton
      onClick={() => setDarkMode(!darkMode)}
      sx={{
        position: "fixed",
        top: 20,
        left: 20,
        fontSize: 24
      }}
    >
      {darkMode ? "🌙" : "☀"}
    </IconButton>
  );
}
