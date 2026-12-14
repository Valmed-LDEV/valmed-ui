/**
 * @description Dashboard table. Wraps the free MUI X DataGrid so apps never import it directly
 * and a later Pro/Premium upgrade is a change in one place.
 * Free-tier limits: at most 100 rows per page, one-column sort and filter, CSV export only.
 * @module DataTable
 */
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import { DATA_GRID_MAX_PAGE_SIZE, PAGE_SIZE_OPTIONS } from "../theme/tokens.js";

/**
 * @typedef {import("@mui/x-data-grid").GridColDef} GridColDef
 * @typedef {import("@mui/x-data-grid").GridPaginationModel} GridPaginationModel
 * @typedef {import("@mui/x-data-grid").GridSortModel} GridSortModel
 * @typedef {import("@mui/x-data-grid").GridFilterModel} GridFilterModel
 */

/**
 * @typedef {Object} DataTableProps
 * @property {readonly Object[]} rows Rows to show (the current page when server-side)
 * @property {readonly GridColDef[]} columns Column definitions
 * @property {boolean} [loading] Shows the loading overlay
 * @property {boolean} [toolbar] Shows the toolbar (columns, filter, density, CSV export); default true
 * @property {(row: any) => string|number} [getRowId] Row id when rows have no id field
 * @property {import("@mui/x-data-grid").GridEventListener<"rowClick">} [onRowClick] Row click handler
 * @property {string} [csvFileName] File name for CSV export
 * @property {number[]} [pageSizeOptions] Page sizes, each at most 100; the first is the default
 * @property {number} [rowCount] Total rows on the server; passing it turns on server-side paging, sorting and filtering
 * @property {GridPaginationModel} [paginationModel] Required server-side
 * @property {(model: GridPaginationModel) => void} [onPaginationModelChange] Required server-side
 * @property {GridSortModel} [sortModel] Controlled sort
 * @property {(model: GridSortModel) => void} [onSortModelChange] Sort change handler
 * @property {GridFilterModel} [filterModel] Controlled filter
 * @property {(model: GridFilterModel) => void} [onFilterModelChange] Filter change handler
 */

/**
 * Renders a data table. Styling props (sx, style, className) are not accepted: all styling lives in the theme.
 *
 * @param {DataTableProps} props Table data and handlers
 * @returns {import("react").JSX.Element} Table
 */
export function DataTable({
  rows,
  columns,
  loading = false,
  toolbar = true,
  getRowId,
  onRowClick,
  csvFileName,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  rowCount,
  paginationModel,
  onPaginationModelChange,
  sortModel,
  onSortModelChange,
  filterModel,
  onFilterModelChange,
}) {
  if (!pageSizeOptions.length || pageSizeOptions.some((size) => size > DATA_GRID_MAX_PAGE_SIZE)) {
    throw new Error(
      "DataTable: page sizes must be 1 to " +
        DATA_GRID_MAX_PAGE_SIZE +
        " rows (free DataGrid limit); use server-side paging (rowCount) for large sets."
    );
  }
  const serverSide = rowCount !== undefined;
  if (serverSide && (!paginationModel || !onPaginationModelChange)) {
    throw new Error("DataTable: server-side mode (rowCount) needs paginationModel and onPaginationModelChange.");
  }
  const mode = serverSide ? "server" : "client";
  /* A table that fits on one page does not need the paging footer. */
  const singlePage = !serverSide && rows.length <= pageSizeOptions[0];

  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        getRowId={getRowId}
        onRowClick={onRowClick}
        pageSizeOptions={pageSizeOptions}
        initialState={serverSide ? undefined : { pagination: { paginationModel: { pageSize: pageSizeOptions[0] } } }}
        paginationMode={mode}
        sortingMode={mode}
        filterMode={mode}
        rowCount={rowCount}
        paginationModel={paginationModel}
        onPaginationModelChange={onPaginationModelChange}
        sortModel={sortModel}
        onSortModelChange={onSortModelChange}
        filterModel={filterModel}
        onFilterModelChange={onFilterModelChange}
        hideFooter={singlePage}
        showToolbar={toolbar}
        slotProps={{
          toolbar: {
            printOptions: { disableToolbarButton: true },
            csvOptions: { fileName: csvFileName },
          },
        }}
      />
    </Box>
  );
}
