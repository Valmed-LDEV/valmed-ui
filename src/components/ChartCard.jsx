/**
 * @description Card that frames one chart. The title says what is shown and includes the unit.
 * Applies the chart mark rules (2px lines, quiet gridlines and axes) to MUI X Charts inside it.
 * @module ChartCard
 */
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { CHART_HEIGHT, LINE_WIDTH } from "../theme/tokens.js";

/**
 * @typedef {Object} ChartCardProps
 * @property {string} title What is shown, with its unit, e.g. "Revenue by month (USD)"
 * @property {string} [subtitle] Optional note under the title
 * @property {import("react").ReactNode} [actions] Controls shown at the top right
 * @property {number} [height] Plot height in px
 * @property {import("react").ReactNode} children One MUI X chart
 */

/**
 * Renders a chart card.
 *
 * @param {ChartCardProps} props Card content
 * @returns {import("react").JSX.Element} Card
 */
export function ChartCard({ title, subtitle, actions, height = CHART_HEIGHT, children }) {
  if (!title) {
    throw new Error("ChartCard: title is required and should say what is shown, including the unit.");
  }
  return (
    <Card>
      <CardContent
        sx={(theme) => ({
          p: theme.dashboard.cardPadding,
          "&:last-child": { pb: theme.dashboard.cardPadding },
          display: "flex",
          flexDirection: "column",
          gap: 2,
        })}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <Box>
            <Typography variant="subtitle1" component="h2" fontWeight={600}>
              {title}
            </Typography>
            {subtitle ? (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            ) : null}
          </Box>
          {actions ?? null}
        </Stack>
        <Box
          sx={(theme) => ({
            height,
            "& .MuiLineElement-root": { strokeWidth: LINE_WIDTH },
            "& .MuiChartsGrid-line": { stroke: theme.palette.divider },
            "& .MuiChartsAxis-line, & .MuiChartsAxis-tick": { stroke: theme.palette.divider },
            "& .MuiChartsAxis-tickLabel": { fill: theme.palette.text.secondary },
          })}
        >
          {children}
        </Box>
      </CardContent>
    </Card>
  );
}
