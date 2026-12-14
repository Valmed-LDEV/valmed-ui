/**
 * @description Grid of chart cards; one column on small screens.
 * @module ChartGrid
 */
import Box from "@mui/material/Box";

const ALLOWED_COLUMNS = [1, 2, 3];

/**
 * Renders chart cards in a grid.
 *
 * @param {{ columns?: 1|2|3, children: import("react").ReactNode }} props Column count on medium screens and up
 * @returns {import("react").JSX.Element} Grid
 */
export function ChartGrid({ columns = 2, children }) {
  if (!ALLOWED_COLUMNS.includes(columns)) {
    throw new Error("ChartGrid: columns must be 1, 2 or 3; got " + String(columns));
  }
  return (
    <Box
      sx={(theme) => ({
        display: "grid",
        gap: theme.dashboard.gap,
        gridTemplateColumns: { xs: "1fr", md: "repeat(" + columns + ", minmax(0, 1fr))" },
      })}
    >
      {children}
    </Box>
  );
}
