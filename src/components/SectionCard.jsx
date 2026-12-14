/**
 * @description Card for a titled block of content (a table, a list, a form) with optional actions.
 * @module SectionCard
 */
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

/**
 * @typedef {Object} SectionCardProps
 * @property {string} title Section title
 * @property {string} [subtitle] Line under the title
 * @property {import("react").ReactNode} [actions] Controls at the top right
 * @property {import("react").ReactNode} children Section content
 */

/**
 * Renders a section card.
 *
 * @param {SectionCardProps} props Card content
 * @returns {import("react").JSX.Element} Card
 */
export function SectionCard({ title, subtitle, actions, children }) {
  if (!title) {
    throw new Error("SectionCard: title is required.");
  }
  return (
    <Card sx={{ flexShrink: 0 }}>
      <CardContent
        sx={(theme) => ({
          p: theme.dashboard.cardPadding,
          "&:last-child": { pb: theme.dashboard.cardPadding },
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
        })}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle1" component="h2">
              {title}
            </Typography>
            {subtitle ? (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            ) : null}
          </Box>
          {actions ? (
            <Stack direction="row" spacing={1} alignItems="center" flexShrink={0}>
              {actions}
            </Stack>
          ) : null}
        </Stack>
        {children}
      </CardContent>
    </Card>
  );
}
