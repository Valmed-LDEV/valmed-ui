# @valmed/ui

Shared theme and layout components for Valmed React dashboards. One look for every dashboard:
MUI with the free MUI X DataGrid and Charts, a teal palette, and light mode only.

## Install

Apps install it straight from this Git repo; npm builds it on install.

    npm install github:Valmed-LDEV/valmed-ui#<tag-or-branch>

Peer dependencies the app must also have: react, react-dom, @mui/material, @emotion/react,
@emotion/styled, @mui/x-data-grid, lucide-react. @mui/x-charts only if the app has charts.

## Use

    import { ThemeProvider } from "@mui/material/styles";
    import { createDashboardTheme, DashboardShell } from "@valmed/ui";

    const theme = createDashboardTheme({ density: "comfortable", contentWidth: "wide" });

    <ThemeProvider theme={theme}>
      <DashboardShell variant="embedded" title="Shipping rules">...</DashboardShell>
    </ThemeProvider>

- density: compact or comfortable.
- contentWidth: narrow (960px), standard (1200px), wide (1440px) or full.
- fontFamily (temporary, optional): keeps an app's current font until the standard font is chosen.

## Components

| Component | Purpose |
|---|---|
| DashboardShell | Page frame. sidebar for standalone apps, embedded for apps inside NetSuite pages (scoped CSS reset, fills its height). |
| KpiRow, KpiTile | Headline numbers. |
| ChartGrid, ChartCard | Chart layout. The card title says what is shown and includes the unit. |
| SectionCard | Titled block of content (a table, a list) with optional actions. |
| FilterBar | One row of filters. Multi-field filters go here. |
| DataTable | Wraps DataGrid. Apps never import DataGrid directly. toolbar={false} hides the toolbar. |
| StatusChip | good, warning or critical, always with an icon and a label. |

ICON_SIZE gives the Lucide icon sizes: inline, chip, button, nav.

## Rules for apps

- No inline styling of colors, fonts or sizes. Use theme tokens (color="text.secondary",
  Typography variants); simple layout (spacing, alignment) in sx is allowed for now.
- Buttons: variant="contained" for primary, variant="soft" for secondary. Sentence case.
- Icons: lucide-react, sized with ICON_SIZE.
- Charts: pass colors={chartColors}; one y-axis; a tooltip on every chart; a legend for 2 or more
  series; bars use borderRadius 4. Never use status colors as series. Never more than six series.
- Tables: at most 100 rows per page; use server-side paging (rowCount) for large sets. CSV export only.
- All colors live in src/theme/palette.js.
