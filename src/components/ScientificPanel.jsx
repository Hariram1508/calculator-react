import { Button, Box } from "@mui/material";

export default function ScientificPanel({ onScientific }) {

  const sciButtons = [
    "sin","cos","tan",
    "√","log","x²",
    "π"
  ];

  return (
    <Box display="grid" gridTemplateColumns="repeat(3,1fr)" gap={1} mb={2}>
      {sciButtons.map(btn => (
        <Button
          key={btn}
          variant="outlined"
          onClick={() => onScientific(btn)}
        >
          {btn}
        </Button>
      ))}
    </Box>
  );
}
