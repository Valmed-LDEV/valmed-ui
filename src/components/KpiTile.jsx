/**
 * @description One headline number with its label, optional unit, caption and status.
 * @module KpiTile
 */
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { StatusChip } from "./StatusChip.jsx";

/**
 * @typedef {Object} KpiTileProps
 * @property {string} label What the number is
 * @property {string|number} value Already formatted value
 * @property {string} [unit] Unit shown after the value
 * @property {string} [caption] Secondary line, e.g. a comparison period
 * @property {import("./StatusChip.jsx").Status} [status] Optional status
 * @property {string} [statusLabel] Required when status is given
 */

/**
 * Renders a KPI tile.
 *
 * @param {KpiTileProps} props Tile content
 * @returns {import("react").JSX.Element} Tile
 */
export function KpiTile({ label, value, unit, caption, status, statusLabel }) {
  return (
    <Card>
      <CardContent
        sx={(theme) => ({
          p: theme.dashboard.cardPadding,
          "&:last-child": { pb: theme.dashboard.cardPadding },
        })}
      >
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Stack direction="row" alignItems="baseline" spacing={0.5}>
          <Typography variant="h4" component="p" fontWeight={600}>
            {value}
          </Typography>
          {unit ? (
            <Typography variant="body2" color="text.secondary">
              {unit}
            </Typography>
          ) : null}
        </Stack>
        {caption ? (
          <Typography variant="caption" color="text.secondary">
            {caption}
          </Typography>
        ) : null}
        {status ? (
          <Box mt={1}>
            <StatusChip status={status} label={statusLabel ?? ""} />
          </Box>
        ) : null}
      </CardContent>
    </Card>
  );
}
