/**
 * @description Row of KPI tiles that wraps on narrow screens.
 * @module KpiRow
 */
import Box from "@mui/material/Box";
import { KPI_MIN_WIDTH } from "../theme/tokens.js";

/**
 * Renders KPI tiles in a responsive row.
 *
 * @param {{ children: import("react").ReactNode }} props KpiTile children
 * @returns {import("react").JSX.Element} Row
 */
export function KpiRow({ children }) {
  return (
    <Box
      sx={(theme) => ({
        display: "grid",
        gap: theme.dashboard.gap,
        gridTemplateColumns: "repeat(auto-fit, minmax(" + KPI_MIN_WIDTH + "px, 1fr))",
      })}
    >
      {children}
    </Box>
  );
}
