/**
 * @description Soft status chip. Always shows an icon and a label, never color alone.
 * @module StatusChip
 */
import Chip from "@mui/material/Chip";
import { CircleCheck, TriangleAlert, OctagonAlert } from "lucide-react";
import { ICON_SIZE } from "../theme/tokens.js";

/** @typedef {"good"|"warning"|"critical"} Status */

const STATUS_ICONS = {
  good: CircleCheck,
  warning: TriangleAlert,
  critical: OctagonAlert,
};

/**
 * Renders a status chip.
 *
 * @param {{ status: Status, label: string }} props Status and its visible label
 * @returns {import("react").JSX.Element} Chip
 */
export function StatusChip({ status, label }) {
  const Icon = STATUS_ICONS[status];
  if (!Icon) {
    throw new Error("StatusChip: status must be good, warning or critical; got " + String(status));
  }
  if (!label) {
    throw new Error("StatusChip: label is required so status is never shown by color alone.");
  }
  return (
    <Chip
      size="small"
      label={label}
      icon={<Icon size={ICON_SIZE.chip} aria-hidden="true" />}
      sx={(theme) => ({
        backgroundColor: theme.dashboard.status[status].soft,
        color: theme.dashboard.status[status].text,
        "& .MuiChip-icon": { color: "inherit" },
      })}
    />
  );
}
