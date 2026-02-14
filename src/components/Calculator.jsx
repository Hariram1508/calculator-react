import { useState, useEffect, useMemo } from "react";
import { Box, Button, Paper, TextField, Typography, Divider } from "@mui/material";
import { evaluate } from "mathjs";
import ScientificPanel from "./ScientificPanel";

export default function Calculator() {

  const [display, setDisplay] = useState("");
  const [history, setHistory] = useState([]);
  const [showSci, setShowSci] = useState(false);
  const [isDegree, setIsDegree] = useState(true);

  /* ================= DEG/RAD ================= */

  const toRadians = (val) =>
    isDegree ? val * (Math.PI / 180) : val;

  /* ================= EVALUATION ================= */

  const handleEqual = () => {
    try {
      const result = evaluate(display);
      setHistory(prev => [...prev, `${display} = ${result}`]);
      setDisplay(result.toString());
    } catch {
      setDisplay("Error");
    }
  };

  /* ================= NORMAL BUTTONS ================= */

  const handleClick = (value) => {

    if (value === "C") return setDisplay("");
    if (value === "DEL") return setDisplay(prev => prev.slice(0, -1));
    if (value === "=") return handleEqual();

    setDisplay(prev => prev + value);
  };

  /* ================= SCIENTIFIC ================= */

  const handleScientific = (value) => {

    const num = parseFloat(display) || 0;

    switch (value) {
      case "sin":
        setDisplay(Math.sin(toRadians(num)).toFixed(6));
        break;
      case "cos":
        setDisplay(Math.cos(toRadians(num)).toFixed(6));
        break;
      case "tan":
        setDisplay(Math.tan(toRadians(num)).toFixed(6));
        break;
      case "√":
        setDisplay(Math.sqrt(num).toFixed(6));
        break;
      case "log":
        setDisplay(Math.log10(num).toFixed(6));
        break;
      case "x²":
        setDisplay(Math.pow(num, 2).toString());
        break;
      case "π":
        setDisplay(prev => prev + Math.PI.toFixed(6));
        break;
      default:
        break;
    }
  };

  /* ================= KEYBOARD SHORTCUTS ================= */

  useEffect(() => {

    const handleKey = (e) => {

      if ((e.key >= "0" && e.key <= "9") || "+-*/.%()".includes(e.key)) {
        setDisplay(prev => prev + e.key);
      }

      if (e.key === "Enter") handleEqual();
      if (e.key === "Backspace")
        setDisplay(prev => prev.slice(0, -1));
      if (e.key === "Escape")
        setDisplay("");

    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);

  }, [display]);

  /* ================= STATISTICS ================= */

  const stats = useMemo(() => {

    const total = history.length;

    let operators = { "+":0, "-":0, "*":0, "/":0, "%":0 };

    history.forEach(item => {
      Object.keys(operators).forEach(op => {
        if (item.includes(op)) operators[op]++;
      });
    });

    const mostUsed =
      Object.keys(operators).reduce((a,b) =>
        operators[a] > operators[b] ? a : b
      );

    return {
      total,
      mostUsed: total === 0 ? "-" : mostUsed
    };

  }, [history]);

  /* ================= BUTTON LIST ================= */

  const normalButtons = [
    "C","DEL","("," )",
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","%","+","="
  ];

  return (
    <Paper
      elevation={8}
      sx={{
        p: 3,
        width: 380,
        mx: "auto",
        mt: 8
      }}
    >

      <TextField
        fullWidth
        value={display}
        InputProps={{ readOnly: true }}
        sx={{ mb: 2 }}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mb: 2 }}
        onClick={() => setShowSci(!showSci)}
      >
        Scientific
      </Button>

      {showSci && (
        <>
          <Button
            variant="outlined"
            fullWidth
            sx={{ mb: 2 }}
            onClick={() => setIsDegree(!isDegree)}
          >
            {isDegree ? "DEG" : "RAD"}
          </Button>

          <ScientificPanel onScientific={handleScientific} />
        </>
      )}

      <Box display="grid" gridTemplateColumns="repeat(4,1fr)" gap={1}>
        {normalButtons.map(btn => (
          <Button
            key={btn}
            variant={btn === "=" ? "contained" : "outlined"}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </Button>
        ))}
      </Box>

      {/* ================= HISTORY ================= */}

      <Box mt={3}>
        <Typography variant="h6">History</Typography>
        {history.map((item, index) => (
          <Typography key={index} variant="body2">
            {item}
          </Typography>
        ))}
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* ================= STATS DASHBOARD ================= */}

      <Box>
        <Typography variant="subtitle1">
          📊 Statistics
        </Typography>

        <Typography variant="body2">
          Total Calculations: {stats.total}
        </Typography>

        <Typography variant="body2">
          Most Used Operator: {stats.mostUsed}
        </Typography>
      </Box>

    </Paper>
  );
}
