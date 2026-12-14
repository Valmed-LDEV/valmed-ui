/**
 * @description Builds the MUI theme every Valmed dashboard uses. Spacing, radius, colors and
 * component styling are fixed; only density and content width change per dashboard.
 * @module createDashboardTheme
 */
import { createTheme } from "@mui/material/styles";
import { brand, neutral, tint, status, chartColors } from "./palette.js";
import { SPACING_UNIT, RADIUS, CONTROL_HEIGHT, DENSITIES, CONTENT_WIDTHS } from "./tokens.js";

/**
 * @typedef {"compact"|"comfortable"} Density
 * @typedef {"narrow"|"standard"|"wide"|"full"} ContentWidth
 * @typedef {Object} DashboardThemeOptions
 * @property {Density} density Spacing inside cards, between blocks, and table row height
 * @property {ContentWidth} contentWidth Max width of the content column
 * @property {string} [fontFamily] Temporary: keeps an app's current font until the standard font is chosen
 */

/**
 * Throws when value is not one of the allowed keys.
 *
 * @param {string} name Option name, for the message
 * @param {unknown} value Value passed in
 * @param {Record<string, unknown>} allowed Allowed keys
 * @returns {void}
 */
function assertOption(name, value, allowed) {
  if (typeof value !== "string" || !Object.prototype.hasOwnProperty.call(allowed, value)) {
    throw new Error(
      "createDashboardTheme: " + name + " must be one of " + Object.keys(allowed).join(", ") + "; got " + String(value)
    );
  }
}

/**
 * Creates the dashboard theme.
 *
 * @param {DashboardThemeOptions} options Per-dashboard options
 * @returns {import("@mui/material/styles").Theme} MUI theme with a dashboard key for layout tokens
 */
export function createDashboardTheme(options) {
  const { density, contentWidth, fontFamily } = options ?? {};
  assertOption("density", density, DENSITIES);
  assertOption("contentWidth", contentWidth, CONTENT_WIDTHS);
  if (fontFamily !== undefined && (typeof fontFamily !== "string" || !fontFamily.trim())) {
    throw new Error("createDashboardTheme: fontFamily must be a non-empty string when given.");
  }
  const densityTokens = DENSITIES[density];

  return createTheme({
    palette: {
      mode: "light",
      primary: { main: brand.primary, contrastText: neutral.onPrimary },
      secondary: { main: brand.accent, contrastText: neutral.textPrimary },
      info: { main: brand.primary },
      success: { main: status.good.main },
      warning: { main: status.warning.main },
      error: { main: status.critical.main },
      background: { default: neutral.background, paper: neutral.surface },
      divider: neutral.border,
      text: {
        primary: neutral.textPrimary,
        secondary: neutral.textSecondary,
        disabled: neutral.textDisabled,
      },
    },
    spacing: SPACING_UNIT,
    shape: { borderRadius: RADIUS.control },
    /* Flat surfaces: no shadows anywhere. */
    shadows: /** @type {any} */ (Array(25).fill("none")),
    typography: {
      ...(fontFamily ? { fontFamily } : {}),
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      subtitle1: { fontWeight: 600 },
      subtitle2: { fontWeight: 600 },
      overline: { fontWeight: 600, letterSpacing: "0.05em", lineHeight: 1.8 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    /* Layout tokens read by @valmed/ui components. */
    dashboard: {
      density,
      contentWidth,
      contentMaxWidth: CONTENT_WIDTHS[contentWidth],
      cardPadding: densityTokens.cardPadding,
      gap: densityTokens.gap,
      chartColors,
      status,
      tint,
    },
    components: {
      MuiButtonBase: {
        defaultProps: { disableRipple: true },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            borderRadius: RADIUS.control,
            minHeight: CONTROL_HEIGHT,
            /* "soft" is the secondary button: a tinted fill in the primary color. */
            variants: [
              {
                props: { variant: "soft" },
                style: {
                  backgroundColor: tint.primary,
                  color: brand.primary,
                  "&:hover": { backgroundColor: tint.primaryHover },
                  "&.Mui-disabled": { backgroundColor: neutral.background, color: neutral.textDisabled },
                },
              },
            ],
          },
        },
      },
      MuiPaper: {
        defaultProps: { elevation: 0, variant: "outlined" },
        styleOverrides: { outlined: { borderColor: neutral.border } },
      },
      MuiCard: {
        defaultProps: { variant: "outlined" },
        styleOverrides: { root: { borderRadius: RADIUS.card } },
      },
      MuiAccordion: {
        defaultProps: { disableGutters: true, elevation: 0 },
        styleOverrides: {
          root: {
            border: "1px solid " + neutral.border,
            borderRadius: RADIUS.card,
            "&:first-of-type, &:last-of-type": { borderRadius: RADIUS.card },
            "&::before": { display: "none" },
          },
        },
      },
      MuiAlert: {
        styleOverrides: { root: { borderRadius: RADIUS.control } },
      },
      MuiTab: {
        styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
      },
      MuiLink: {
        defaultProps: { underline: "hover" },
      },
      MuiTextField: {
        defaultProps: { variant: "outlined", size: "small" },
      },
      MuiSelect: {
        defaultProps: { size: "small" },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.control,
            "&:not(.MuiInputBase-multiline)": { height: CONTROL_HEIGHT },
          },
          notchedOutline: { borderColor: neutral.border },
        },
      },
      MuiChip: {
        styleOverrides: { root: { borderRadius: RADIUS.control, fontWeight: 600 } },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: RADIUS.control,
            "&.Mui-selected": { backgroundColor: tint.primary, color: brand.primary },
            "&.Mui-selected:hover": { backgroundColor: tint.primaryHover },
          },
        },
      },
      MuiDataGrid: {
        defaultProps: { density: densityTokens.gridDensity, disableRowSelectionOnClick: true },
        styleOverrides: {
          root: {
            borderColor: neutral.border,
            borderRadius: RADIUS.card,
            backgroundColor: neutral.surface,
          },
        },
      },
    },
  });
}
