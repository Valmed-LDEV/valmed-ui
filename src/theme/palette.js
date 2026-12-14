/**
 * @description Every color used by @valmed/ui. Keep all colors in this file so palette
 * presets can be added later without changing apps.
 * @module palette
 */

/** Brand colors. */
export const brand = {
  primary: "#0F4C5C",
  accent: "#1FB5AD",
};

/** Surfaces, borders and text inks. */
export const neutral = {
  background: "#F5F7F8",
  surface: "#FFFFFF",
  border: "#E1E6E8",
  textPrimary: "#14262C",
  textSecondary: "#56676E",
  textDisabled: "#9AA6AB",
  onPrimary: "#FFFFFF",
};

/** Soft tints used by secondary buttons and selected navigation. */
export const tint = {
  primary: "#E3EEF0",
  primaryHover: "#D2E3E7",
};

/**
 * Status colors (good, warning, critical). Reserved for status chips: never use them as chart series.
 */
export const status = {
  good: { main: "#1E7F4F", soft: "#E3F3EA", text: "#14593A" },
  warning: { main: "#B26A00", soft: "#FBF0DC", text: "#7A4800" },
  critical: { main: "#C0362C", soft: "#FBE6E4", text: "#8C231C" },
};

/*
 * Categorical chart colors, light mode. Validated 2026-12-14 with the dataviz validator
 * (--mode light, white surface): all checks pass. #00897B replaced the proposed #00857A,
 * which failed the chroma floor. Assign by series in this fixed order; never cycle past six.
 */
export const chartColors = ["#00897B", "#C8661C", "#3F5BD8", "#C43F7C", "#6E8B24", "#8A63C9"];
