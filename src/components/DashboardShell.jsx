/**
 * @description Page frame for a dashboard. "sidebar" is for standalone apps with navigation;
 * "embedded" is for apps shown inside NetSuite pages: it scopes the CSS reset to the app and
 * fills the height it is given, so the app can scroll its own panes.
 * @module DashboardShell
 */
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import ScopedCssBaseline from "@mui/material/ScopedCssBaseline";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { ICON_SIZE, NAV_ICON_GUTTER, SIDEBAR_WIDTH } from "../theme/tokens.js";

const VARIANTS = ["sidebar", "embedded"];

/**
 * @typedef {Object} NavItem
 * @property {string} key Stable key
 * @property {string} label Visible label
 * @property {import("react").ComponentType<{ size?: number }>} [icon] Lucide icon component
 * @property {boolean} [selected] Marks the current page
 * @property {() => void} [onClick] Click handler
 */

/**
 * @typedef {Object} DashboardShellProps
 * @property {"sidebar"|"embedded"} variant Layout variant
 * @property {string} [title] Page title
 * @property {string} [subtitle] Line under the title
 * @property {import("react").ReactNode} [actions] Controls at the top right
 * @property {NavItem[]} [navItems] Sidebar entries (sidebar variant only)
 * @property {import("react").ReactNode} children Page content
 */

/**
 * Renders the title row.
 *
 * @param {{ title?: string, subtitle?: string, actions?: import("react").ReactNode }} props Header content
 * @returns {import("react").JSX.Element|null} Header or nothing when there is no title
 */
function ShellHeader({ title, subtitle, actions }) {
  if (!title) {
    return null;
  }
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2} useFlexGap flexWrap="wrap">
      <Box>
        <Typography variant="h5" component="h1">
          {title}
        </Typography>
        {subtitle ? (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        ) : null}
      </Box>
      {actions ? (
        <Stack direction="row" spacing={1} alignItems="center">
          {actions}
        </Stack>
      ) : null}
    </Stack>
  );
}

/**
 * Renders the content column at the theme's content width.
 *
 * @param {Omit<DashboardShellProps, "variant"|"navItems"> & { fill: boolean }} props Header, content, and whether to fill the parent height
 * @returns {import("react").JSX.Element} Content column
 */
function ShellContent({ title, subtitle, actions, fill, children }) {
  return (
    <Box
      sx={(theme) => ({
        width: "100%",
        maxWidth: theme.dashboard.contentMaxWidth === null ? "none" : theme.dashboard.contentMaxWidth,
        mx: "auto",
        p: theme.dashboard.gap,
        display: "flex",
        flexDirection: "column",
        gap: theme.dashboard.gap,
        ...(fill ? { flex: 1, minHeight: 0 } : {}),
      })}
    >
      <ShellHeader title={title} subtitle={subtitle} actions={actions} />
      {children}
    </Box>
  );
}

/**
 * Renders the dashboard frame.
 *
 * @param {DashboardShellProps} props Shell options and content
 * @returns {import("react").JSX.Element} Shell
 */
export function DashboardShell({ variant, title, subtitle, actions, navItems = [], children }) {
  if (!VARIANTS.includes(variant)) {
    throw new Error("DashboardShell: variant must be sidebar or embedded; got " + String(variant));
  }

  if (variant === "embedded") {
    return (
      <ScopedCssBaseline
        sx={{ bgcolor: "background.default", height: "100%", display: "flex", flexDirection: "column" }}
      >
        <ShellContent title={title} subtitle={subtitle} actions={actions} fill>
          {children}
        </ShellContent>
      </ScopedCssBaseline>
    );
  }

  return (
    <>
      <CssBaseline />
      <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
        <Box
          component="nav"
          aria-label="Main"
          sx={{
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            borderRight: 1,
            borderColor: "divider",
            bgcolor: "background.paper",
            py: 2,
          }}
        >
          <List dense disablePadding>
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <ListItemButton key={item.key} selected={Boolean(item.selected)} onClick={item.onClick} sx={{ mx: 1 }}>
                  {Icon ? (
                    <ListItemIcon sx={{ minWidth: NAV_ICON_GUTTER, color: "inherit" }}>
                      <Icon size={ICON_SIZE.nav} />
                    </ListItemIcon>
                  ) : null}
                  <ListItemText primary={item.label} />
                </ListItemButton>
              );
            })}
          </List>
        </Box>
        <Box component="main" sx={{ flexGrow: 1, minWidth: 0 }}>
          <ShellContent title={title} subtitle={subtitle} actions={actions} fill={false}>
            {children}
          </ShellContent>
        </Box>
      </Box>
    </>
  );
}
