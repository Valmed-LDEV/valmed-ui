/**
 * @description One row of filter controls above the content. Multi-field filters live here,
 * because the free DataGrid filters one column at a time.
 * @module FilterBar
 */
import Box from "@mui/material/Box";

/**
 * Renders a filter row.
 *
 * @param {{ children: import("react").ReactNode, actions?: import("react").ReactNode }} props Filter controls and right-aligned actions
 * @returns {import("react").JSX.Element} Filter row
 */
export function FilterBar({ children, actions }) {
  return (
    <Box
      role="group"
      aria-label="Filters"
      sx={(theme) => ({
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: theme.dashboard.gap,
      })}
    >
      {children}
      {actions ? <Box sx={{ ml: "auto", display: "flex", gap: 1 }}>{actions}</Box> : null}
    </Box>
  );
}
