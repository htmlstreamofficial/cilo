import { defineItems } from "#registry/define";

const { component } = defineItems({ variant: "base" });

// The data table's core and its parts, one item each: a part depends on the core, never on
// another part, and a block lists the parts it renders.
export const DATA_TABLE_COMPONENT = [
  component("data-table", {
    title: "Data Table",
    description:
      "The data table component's core: DataTable draws any TanStack Table v9 table on the stock Table, reading each feature off the table and handling accessibility itself.",
    files: ["data-table.tsx", "data-table-types.tsx"],
    deps: ["table", "utils"],
    npm: ["@tanstack/react-table"],
    docs: "Cilo's data table needs TanStack Table v9: @tanstack/react-table is now at ^9. If this project had v8, its own tables written for v8 (useReactTable, getCoreRowModel()) must move to v9's API (tableFeatures, useTable with features, createColumnHelper typed by them); meanwhile v9's @tanstack/react-table/legacy entry (useLegacyTable with the get*RowModel() stubs) keeps v8-style code running.",
  }),
  component("data-table-column-header", {
    title: "Data Table Column Header",
    description:
      "A data table component part after shadcn's tasks example: DataTableColumnHeader turns a column header into a menu that sorts the column ascending or descending or hides it.",
    files: ["data-table-column-header.tsx"],
    deps: ["@cilo/data-table", "button", "dropdown-menu", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-pagination", {
    title: "Data Table Pagination",
    description:
      "A data table component part for paging, after shadcn's tasks example: the selected-row count, a rows-per-page Select, the page position and first/previous/next/last buttons, browser or server paging.",
    files: ["data-table-pagination.tsx"],
    deps: ["@cilo/data-table", "button", "select", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-view-options", {
    title: "Data Table View Options",
    description:
      "A data table component part for column visibility, after shadcn's tasks example: DataTableViewOptions puts a View button whose menu shows or hides each hideable column.",
    files: ["data-table-view-options.tsx"],
    deps: ["@cilo/data-table", "button", "dropdown-menu", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-select-column", {
    title: "Data Table Select Column",
    description:
      "A data table component part: createSelectColumn builds shadcn's select column on the stock Checkbox, a header checkbox for the page's selectable rows and one per row, a parent mixed until all are.",
    files: ["data-table-select-column.tsx"],
    main: "createSelectColumn",
    deps: ["@cilo/data-table", "checkbox"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-toolbar", {
    title: "Data Table Toolbar",
    description:
      "A data table component part, the toolbar after shadcn's tasks example: a search box bound to one column, each column's declared filter, Reset, and a status that reads out the result count.",
    files: ["data-table-toolbar.tsx"],
    deps: ["@cilo/data-table", "input", "button", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-faceted-filter", {
    title: "Data Table Faceted Filter",
    description:
      "A data table component part after shadcn's tasks example: DataTableFacetedFilter picks several values of one column from a searchable popover list with counts, shown as badges on the trigger.",
    files: ["data-table-faceted-filter.tsx"],
    deps: [
      "@cilo/data-table",
      "popover",
      "command",
      "badge",
      "separator",
      "button",
    ],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-toggle-filter", {
    title: "Data Table Toggle Filter",
    description:
      "A data table component part that filters one column to one value at a time with chips: DataTableToggleFilter draws a stock ToggleGroup, All first, with row counts per chip.",
    files: ["data-table-toggle-filter.tsx"],
    deps: ["@cilo/data-table", "toggle-group"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-skeleton", {
    title: "Data Table Skeleton",
    description:
      "A data table component part for loading: DataTableSkeleton draws placeholder rows under the real header, laid out as each column's cells, while a page fetches.",
    files: ["data-table-skeleton.tsx"],
    deps: ["@cilo/data-table", "skeleton", "table"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-date-filter", {
    title: "Data Table Date Filter",
    description:
      "A data table component part, DataTableDateFilter: filters one date column by a range picked on the stock Calendar in a Popover, with Clear; dateRangeFilter() sets up the column.",
    files: ["data-table-date-filter.tsx"],
    deps: [
      "@cilo/data-table",
      "popover",
      "calendar",
      "button",
      "separator",
      "use-mobile",
    ],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-range-filter", {
    title: "Data Table Range Filter",
    description:
      "A data table component part: DataTableRangeFilter narrows one number column to a range from a Popover with a two-thumb Slider and Min and Max inputs, between the column's faceted min and max.",
    files: ["data-table-range-filter.tsx"],
    deps: [
      "@cilo/data-table",
      "popover",
      "slider",
      "input",
      "field",
      "badge",
      "separator",
      "button",
    ],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-boolean-filter", {
    title: "Data Table Boolean Filter",
    description:
      "A data table component part for a true/false column: DataTableBooleanFilter, a ToggleGroup of All and two answers with row counts, and booleanFilter() giving the column its filter function.",
    files: ["data-table-boolean-filter.tsx"],
    deps: ["@cilo/data-table", "toggle-group", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-row-actions", {
    title: "Data Table Row Actions",
    description:
      "A data table component part: DataTableRowActions opens a row's DropdownMenu of typed actions and keeps focus when its row leaves the table; createActionsColumn adds a column of these menus.",
    files: ["data-table-row-actions.tsx"],
    deps: ["@cilo/data-table", "button", "dropdown-menu"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-action-bar", {
    title: "Data Table Action Bar",
    description:
      "A data table component part for bulk actions: DataTableActionBar shows a toolbar sticky at the viewport's bottom while rows are selected, with the count, Clear selection and your actions.",
    files: ["data-table-action-bar.tsx"],
    deps: ["@cilo/data-table", "button", "separator", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-export", {
    title: "Data Table Export",
    description:
      "A data table component part: exportTableToCsv downloads the visible columns and every row the filters keep, or only the selected, as a CSV guarded against CSV injection, with an Export button.",
    files: ["data-table-export.tsx"],
    main: "DataTableExportButton",
    deps: ["@cilo/data-table", "button"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-empty", {
    title: "Data Table Empty",
    description:
      "A data table component part for empty states: DataTableEmptyState for a table with no rows yet, and DataTableNoResults with Clear filters when filters match no rows.",
    files: ["data-table-empty.tsx"],
    main: "DataTableEmptyState",
    deps: ["@cilo/data-table", "empty", "button"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-column-resizer", {
    title: "Data Table Column Resizer",
    description:
      "A data table component part: DataTableColumnResizer puts a drag handle on a header cell's end edge that resizes its column by pointer or keyboard and resets on double click.",
    files: ["data-table-column-resizer.tsx"],
    deps: ["@cilo/data-table", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-pin-menu", {
    title: "Data Table Pin Menu",
    description:
      "A data table component part for column pinning: DataTableColumnPinMenu puts a header menu to pin a column to the start or end or unpin it, offering only moves that change something.",
    files: ["data-table-pin-menu.tsx"],
    main: "DataTableColumnPinMenu",
    deps: ["@cilo/data-table", "button", "dropdown-menu"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-expand-column", {
    title: "Data Table Expand Column",
    description:
      "A data table component part for rows that open: createExpandColumn builds a chevron column that expands sub-rows or detail rows, its header a button that expands or collapses every row.",
    files: ["data-table-expand-column.tsx"],
    main: "createExpandColumn",
    deps: ["@cilo/data-table", "button", "utils"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-grouping", {
    title: "Data Table Grouping",
    description:
      "A data table component part for grouping with aggregation: DataTableGroupingMenu's Group by button, expandable group rows with their row counts, and every stock aggregation function.",
    files: ["data-table-grouping.tsx"],
    main: "DataTableGroupingMenu",
    deps: ["@cilo/data-table", "button", "dropdown-menu"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-row-pinning", {
    title: "Data Table Row Pinning",
    description:
      "A data table component part for row pinning: DataTableRowPinButton pins its row to the top or bottom of the table, where pinned rows sit in a body of their own, and unpins it.",
    files: ["data-table-row-pinning.tsx"],
    main: "createRowPinColumn",
    deps: ["@cilo/data-table", "button", "dropdown-menu"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-virtual-body", {
    title: "Data Table Virtual Body",
    description:
      "A data table component part for long tables: DataTableVirtualBody draws only the rows in view with TanStack Virtual, keeping the sticky header and native column widths.",
    files: ["data-table-virtual-body.tsx"],
    deps: ["@cilo/data-table"],
    npm: ["@tanstack/react-virtual"],
  }),
  component("data-table-row-dnd", {
    title: "Data Table Row Drag and Drop",
    description:
      "A data table component part that reorders rows by drag and drop, after shadcn's dashboard-01 table: DataTableRowDnd with handles for mouse, touch and keyboard, and onReorder.",
    files: ["data-table-row-dnd.tsx"],
    deps: ["@cilo/data-table", "button", "utils"],
    npm: [
      "@dnd-kit/core@6.3.1",
      "@dnd-kit/modifiers",
      "@dnd-kit/sortable",
      "@dnd-kit/utilities",
      "@tanstack/react-table",
    ],
  }),
  component("data-table-column-dnd", {
    title: "Data Table Column Drag and Drop",
    description:
      "A data table component part for reordering columns by drag and drop with @dnd-kit, after shadcn's dashboard-01: a grip in each header, keyboard moves and screen reader announcements.",
    files: ["data-table-column-dnd.tsx"],
    deps: ["@cilo/data-table", "button", "utils"],
    npm: [
      "@dnd-kit/core@6.3.1",
      "@dnd-kit/modifiers",
      "@dnd-kit/sortable",
      "@tanstack/react-table",
    ],
  }),
  component("data-table-sort-menu", {
    title: "Data Table Sort Menu",
    description:
      "A data table component part for sorting by several columns: DataTableSortMenu, a Sort button whose popover lists the sort rules in priority order, each with column, direction and a drag handle.",
    files: ["data-table-sort-menu.tsx"],
    deps: ["@cilo/data-table", "button", "badge", "popover", "select", "utils"],
    npm: [
      "@tanstack/react-table",
      "@dnd-kit/core@6.3.1",
      "@dnd-kit/sortable",
      "@dnd-kit/modifiers",
    ],
  }),
  component("data-table-filter-menu", {
    title: "Data Table Filter Menu",
    description:
      "A data table component part: DataTableFilterMenu, an advanced filter list in a Popover where each rule picks a column, an operator and a value, and a row must pass every rule.",
    files: ["data-table-filter-menu.tsx"],
    deps: ["@cilo/data-table", "badge", "button", "input", "popover", "select"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-editable-cell", {
    title: "Data Table Editable Cell",
    description:
      "A data table component part for editing one cell at a time in place: editableCell gives a column a text, number or select editor with validation, committed through onCellEdit.",
    files: ["data-table-editable-cell.tsx"],
    main: "editableCell",
    deps: ["@cilo/data-table", "input", "select"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-url-state", {
    title: "Data Table URL State",
    description:
      "A data table component part, useDataTableUrlState: keeps a table's page, page size, sort, column filters and global search in the query string, with no router or URL library.",
    docs: "In Next.js App Router (14.1+), pass search: useSearchParams().toString() (inside a Suspense boundary) so the server render matches; the hook's own history writes go through Next's patched history, so useSearchParams follows them, but they do not run Server Components again: when the page reads its data on the server with readDataTableUrlState(await searchParams), pass navigate: (href, history) => router[history](href, { scroll: false }) from useRouter() (href is absolute, so a basePath is not added twice; navigate needs search). A router.push or <Link> to the same page reaches the table through that search prop, not by itself. It does not handle routing, scroll restoration, row selection, column visibility or sizing.",
    files: ["use-data-table-url-state.ts", "data-table-url-state.ts"],
    main: "useDataTableUrlState",
    deps: ["@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  component("data-table-cell-selection", {
    title: "Data Table Cell Selection",
    description:
      "A data table component part for spreadsheet-style cell selection: click, drag and keyboard ranges, copy as tab-separated rows, and an editor on Enter or F2.",
    files: ["data-table-cell-selection.tsx"],
    deps: ["@cilo/data-table", "utils"],
    npm: ["@tanstack/react-table"],
  }),
];
