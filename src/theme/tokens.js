/**
 * @description Fixed sizes and per-dashboard options for @valmed/ui.
 * @module tokens
 */

/** Base spacing unit in px; theme.spacing(n) = n * 8px. */
export const SPACING_UNIT = 8;

/** Corner radii in px. */
export const RADIUS = { card: 10, control: 8, bar: 4 };

/** Height of buttons and single-line inputs in px. */
export const CONTROL_HEIGHT = 40;

/** Chart line width in px. */
export const LINE_WIDTH = 2;

/** Default chart plot height in px. */
export const CHART_HEIGHT = 280;

/** Smallest KPI tile width in px before tiles wrap. */
export const KPI_MIN_WIDTH = 200;

/** Sidebar width in px for the sidebar shell variant. */
export const SIDEBAR_WIDTH = 240;

/** Width reserved for a navigation icon in px. */
export const NAV_ICON_GUTTER = 32;

/**
 * Lucide icon sizes in px. inline: next to body text; chip: inside chips;
 * button: in buttons; nav: navigation and expand toggles.
 */
export const ICON_SIZE = { inline: 14, chip: 14, button: 16, nav: 18 };

/** The free DataGrid allows at most 100 rows per page. */
export const DATA_GRID_MAX_PAGE_SIZE = 100;

/** Page sizes offered by DataTable; the first is the default. */
export const PAGE_SIZE_OPTIONS = [25, 50, 100];

/**
 * Density presets. cardPadding and gap are spacing multipliers.
 * @type {Record<"compact"|"comfortable", {cardPadding: number, gap: number, gridDensity: "compact"|"standard"}>}
 */
export const DENSITIES = {
  compact: { cardPadding: 2, gap: 2, gridDensity: "compact" },
  comfortable: { cardPadding: 3, gap: 3, gridDensity: "standard" },
};

/**
 * Content max widths in px; null means full width.
 * @type {Record<"narrow"|"standard"|"wide"|"full", number|null>}
 */
export const CONTENT_WIDTHS = {
  narrow: 960,
  standard: 1200,
  wide: 1440,
  full: null,
};
