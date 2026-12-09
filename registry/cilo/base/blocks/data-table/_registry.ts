import { defineItems } from "#registry/define";
import { STATUS_CSS_VARS } from "#registry/shared/status-tokens";

const { block } = defineItems({ variant: "base" });

export const DATA_TABLE_BLOCKS = [
  block("b-data-table-1", {
    title: "Payments Data Table",
    description:
      "shadcn's payments data table demo on TanStack Table v9 (upgrades a v8 project's package): email filter, sorting, a Columns menu, row selection, row actions and paging.",
    categories: ["data-table-examples"],
    deps: ["table", "checkbox", "button", "dropdown-menu", "input"],
    npm: ["@tanstack/react-table"],
    docs: "This example installs @tanstack/react-table ^9. If the project had v8, tables written for it (useReactTable, getCoreRowModel()) must move to v9's API (tableFeatures, useTable); until then v9's @tanstack/react-table/legacy entry (useLegacyTable) keeps them running.",
    shadcnExample: "DataTableDemo",
    shadcnAdapted:
      "six payments, five a page so paging shows; aria-sort, row-named labels",
  }),
  block("b-data-table-2", {
    title: "Table with Footer",
    description:
      "Invoices with a caption on the data table, the footer row carrying the total summed from the rows under the amount column.",
    categories: ["data-table-examples"],
    deps: ["utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-3", {
    title: "Sortable Headers Table",
    description:
      "Email and amount columns sorted on TanStack Table from header menus (Asc, Desc) whose arrow shows the direction, with aria-sort on the sorted header cell.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-column-header"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-4", {
    title: "Filtering Table",
    description:
      "A filtering table: the data table toolbar's search box on the email column's filter, a count of the matching payments, and an empty row naming the query with Clear filters.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-toolbar",
      "@cilo/data-table-empty",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-5", {
    title: "Row Selection Table",
    description:
      "A select-all checkbox that turns mixed when some rows are chosen, a checkbox per row, selected rows tinted through data-state and the selected count below.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-select-column"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-6", {
    title: "Row Actions Table",
    description:
      "Per-row commands in the data table's row menu (Edit, Duplicate, a destructive Delete) behind a ghost icon button named after its row.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-row-actions"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-7", {
    title: "Paginated Table",
    description:
      "A paginated data table of 23 orders after shadcn's guide: a live row range beside the component's pagination, with Rows per page, Page n of m and first, previous, next and last buttons.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-pagination"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-8", {
    title: "Column Visibility Table",
    description:
      "A View menu of checkbox items that shows or hides each hideable column; the identifying name column cannot be hidden.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-view-options"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-9", {
    title: "Basic Table",
    description:
      "A caption, a header row and right-aligned amounts — the plainest data table.",
    categories: ["data-table-examples"],
    deps: ["utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-10", {
    title: "Table with Badges",
    description:
      "Task status and priority as Badges in cells, outline badges marked by a dot from the success, warning and info tokens the item declares.",
    categories: ["data-table-examples"],
    deps: ["badge", "utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-data-table-11", {
    title: "Table with Select",
    description:
      "An editable cell: each task's assignee is a small Select named after its task.",
    categories: ["data-table-examples"],
    deps: ["select", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-12", {
    title: "Table with Input",
    description:
      "An editable cell: each product's quantity is a number Input named after its product.",
    categories: ["data-table-examples"],
    deps: ["input", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-13", {
    title: "Column Header Menu Table",
    description:
      "A payments table with the data table's column header menu, after shadcn's guide: each header sorts or hides its column, and a hidden column comes back from a Show button.",
    categories: ["data-table-examples"],
    deps: ["button", "@cilo/data-table", "@cilo/data-table-column-header"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-14", {
    title: "Status Tabs Table",
    description:
      "A table filtered by status tabs, each trigger counting its matches from the data itself, with a No rows row and a Showing N of M line against every row.",
    categories: ["data-table-examples"],
    deps: ["tabs", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-15", {
    title: "Expandable Rows Table",
    description:
      "An order table whose rows open in place into their line items, sub-rows that reuse the table's columns so amounts add down to Total paid; several open at once.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-expand-column"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-16", {
    title: "Grouped Rows Table",
    description:
      "Rows grouped by day, one tbody per day under a rowgroup heading, times only in the rows, and a caption counting the rows shown against every order placed.",
    categories: ["data-table-examples"],
    deps: ["table", "@cilo/data-table", "@cilo/data-table-grouping"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-17", {
    title: "Regrouping Sort Table",
    description:
      "A table with a Sort menu where Newest and Oldest keep the rows under day headings and Highest total drops them into one ranked list whose rows name their own day.",
    categories: ["data-table-examples"],
    deps: ["table", "dropdown-menu", "button", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-18", {
    title: "Group Subtotals Table",
    description:
      "Products grouped by category under rowgroup headings that carry each group's subtotals in the same columns as the rows, closed by a footer total.",
    categories: ["data-table-examples"],
    deps: ["table", "@cilo/data-table", "@cilo/data-table-grouping"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-19", {
    title: "Bulk Actions Header Table",
    description:
      "A table where picking a row opens the action bar above the column heads, which stay so every cell keeps its header: the pick named, clear, Change price and Reorder.",
    categories: ["data-table-examples"],
    deps: [
      "table",
      "@cilo/data-table",
      "@cilo/data-table-action-bar",
      "@cilo/data-table-select-column",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-20", {
    title: "Staged Price Change Table",
    description:
      "A price change staged before it is written: a signed percent stepper, picked rows previewing the new price from the old, and an Apply button naming how many rows change.",
    categories: ["data-table-examples"],
    deps: [
      "button",
      "utils",
      "@cilo/data-table",
      "@cilo/data-table-select-column",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-21", {
    title: "Folding Columns Table",
    description:
      "Container queries fold the secondary columns out one by one as the table narrows, and their facts reappear as a caption line under the customer.",
    categories: ["data-table-examples"],
    deps: ["utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-22", {
    title: "Height-Keeping Filter Table",
    description:
      "A View menu cuts the rows without shrinking the table: matches move to the top, the rest stay invisible and aria-hidden, and the header counts 3 of 6.",
    categories: ["data-table-examples"],
    deps: [
      "dropdown-menu",
      "button",
      "utils",
      "@cilo/data-table",
      "@cilo/data-table-toolbar",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-23", {
    title: "Inline Measure Bar Table",
    description:
      "A weekly revenue table with a bar from zero in each cell so the long weeks show without reading a figure, the discount days marked along the bar.",
    categories: ["data-table-examples"],
    deps: ["utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-24", {
    title: "Diverging Bar Table",
    description:
      "The average order per week as a bar growing either way from the period's average, a hairline down the column, with above or below and the gap in words.",
    categories: ["data-table-examples"],
    deps: ["utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-25", {
    title: "Deadline Cell Table",
    description:
      "Each order's pack time against the van's departure in words and tone: minutes late in destructive, minutes to spare in warning, On time muted, with a matching dot.",
    categories: ["data-table-examples"],
    deps: ["utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
    cssVars: STATUS_CSS_VARS,
  }),
  block("b-data-table-26", {
    title: "Column Reorder Table",
    description:
      "Each column header's menu moves the column one place before or after its neighbor, keeps focus on that header and announces the new position.",
    categories: ["data-table-examples"],
    deps: ["button", "dropdown-menu", "utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-27", {
    title: "Column Calculation Table",
    description:
      "Stock items with a Calculate menu in the footer of each number column: Sum, Average, Min or Max previewed over the rows shown, the chosen result kept in the footer cell.",
    categories: ["data-table-examples"],
    deps: ["button", "dropdown-menu", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-28", {
    title: "Trend Cell Table",
    description:
      "A subcontractor table with an eight-week on-time line in a cell, the latest figure after it, and rows 15% or more under their best marked Falling in words as well as by the end dot.",
    categories: ["data-table-examples"],
    deps: ["chart", "@cilo/data-table"],
    npm: ["@tanstack/react-table", "recharts"],
  }),
  block("b-data-table-29", {
    title: "Filter-Scoped Selection Table",
    description:
      "A products table with row selection and a name filter: picks survive the filter, the bulk action archives only the picks in view, and a line counts those selected outside.",
    categories: ["data-table-examples"],
    deps: [
      "button",
      "@cilo/data-table",
      "@cilo/data-table-select-column",
      "@cilo/data-table-toolbar",
      "@cilo/data-table-empty",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-30", {
    title: "Load, Refresh and Retry Table",
    description:
      "A table showing the collection states in one region: skeleton rows on first load, a refresh that keeps the last rows, and a failed refresh that turns the button into Retry.",
    categories: ["data-table-examples"],
    deps: [
      "button",
      "skeleton",
      "utils",
      "@cilo/data-table",
      "@cilo/data-table-skeleton",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-31", {
    title: "Cross-Page Selection Table",
    description:
      "A cross-page selection table: select all orders across pages held as the set minus exclusions, so picks survive paging and the count stays right.",
    categories: ["data-table-examples"],
    deps: [
      "button",
      "utils",
      "@cilo/data-table",
      "@cilo/data-table-select-column",
      "@cilo/data-table-pagination",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-32", {
    title: "Scroll Region Table",
    description:
      "Twelve monthly columns in the stock table's scroller, made a named region you can tab to and scroll by keyboard, each product a row header, with an edge fade while more columns lie past.",
    categories: ["data-table-examples"],
    deps: ["utils", "@cilo/data-table"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-33", {
    title: "Partial Bulk Outcome Table",
    description:
      "A bulk publish from the action bar that reports 2 published, 1 failed and offers Retry failed, the failed row kept picked with its reason.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-action-bar",
      "@cilo/data-table-select-column",
      "utils",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-34", {
    title: "Tasks Table",
    description:
      "shadcn's tasks example on the data table component: a select column, label badges, status and priority with icons, row actions, a toolbar with search and faceted filters, and full pagination.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-column-header",
      "@cilo/data-table-pagination",
      "@cilo/data-table-view-options",
      "@cilo/data-table-select-column",
      "@cilo/data-table-toolbar",
      "@cilo/data-table-faceted-filter",
      "@cilo/data-table-row-actions",
      "badge",
      "button",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-35", {
    title: "Server-Side Customers Table",
    description:
      "A server-side customers table on the data table component in manual mode: the server pages, sorts and searches, with a skeleton while a page loads, a debounced search and Retry.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-column-header",
      "@cilo/data-table-pagination",
      "@cilo/data-table-toolbar",
      "@cilo/data-table-skeleton",
      "@cilo/data-table-empty",
      "button",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-36", {
    title: "Virtualized Request Log Table",
    description:
      "A virtualized request log of 10,000 rows on the data table component's virtual body: only the rows in view are drawn, under a sticky header in a focusable scroll region.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-virtual-body", "badge"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-37", {
    title: "Draggable Rows Table",
    description:
      "shadcn's dashboard-01 outline on the data table component: document sections reorder by a grip in each row with a pointer, a finger or the keyboard, each move announced.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-row-dnd", "badge"],
    npm: ["@dnd-kit/sortable", "@tanstack/react-table"],
  }),
  block("b-data-table-38", {
    title: "Cell Selection Table",
    description:
      "Units sold per product per month with spreadsheet-style cell selection: click, Shift+click, drag or arrow keys, and Ctrl or Cmd+C copies the selection as tab-separated rows.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-cell-selection"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-39", {
    title: "Inline Edit Table",
    description:
      "The data table component's editable cells on a stock list: a click, Enter or F2 opens an Input or Select, Enter commits, Escape cancels, and a value failing its check stays open.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-editable-cell"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-40", {
    title: "Column Layout Table",
    description:
      "A shipments table wide enough to scroll sideways, each header with a reorder grip, a pin menu and a resize handle; pinned columns stick, and resizing works by keyboard.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-pin-menu",
      "@cilo/data-table-column-resizer",
      "@cilo/data-table-column-dnd",
      "utils",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-41", {
    title: "Programme Filters Table",
    description:
      "A three-day conference programme on the data table component with typed toolbar filters declared in column meta: a search box, a Day date range, a Length range slider and a Hands-on toggle.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-toolbar",
      "@cilo/data-table-date-filter",
      "@cilo/data-table-range-filter",
      "@cilo/data-table-boolean-filter",
      "@cilo/data-table-empty",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-42", {
    title: "Shareable View Table",
    description:
      "A sales pipeline table whose view lives in the URL: filter rules and the multi-column sort are kept in the query string, so a pasted link or the back button reopens the same view.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-filter-menu",
      "@cilo/data-table-sort-menu",
      "@cilo/data-table-url-state",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-43", {
    title: "Group By Table",
    description:
      "Quarterly sales grouped at run time on the data table component: a Group by menu nests Region and Rep in the order checked, and each group row aggregates its rows.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-grouping"],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-44", {
    title: "Bulk Action Bar Table",
    description:
      "A support inbox on the data table component where picking tickets opens a bulk action bar at the bottom of the viewport, with a CSV export of the picked rows and Resolve.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-select-column",
      "@cilo/data-table-action-bar",
      "@cilo/data-table-export",
      "@cilo/data-table-empty",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-45", {
    title: "Pinned Incidents Table",
    description:
      "An incident list on the data table component whose rows pin to the top or bottom from a menu and stay on every page, with a line counting the pinned rows beside the page's others.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-pagination",
      "@cilo/data-table-row-pinning",
      "badge",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-46", {
    title: "Shift Rota Table",
    description:
      "A shift rota table on the data table component where equal neighbouring days and wards merge into one cell, rebuilt after every sort and filter.",
    categories: ["data-table-examples"],
    deps: [
      "@cilo/data-table",
      "@cilo/data-table-column-header",
      "@cilo/data-table-toolbar",
      "@cilo/data-table-faceted-filter",
    ],
    npm: ["@tanstack/react-table"],
  }),
  block("b-data-table-47", {
    title: "Order Lines Table",
    description:
      "Orders on the data table component that open into their line items as sub-rows, each order's chevron and the header's Expand all opening or closing them, with aria-expanded.",
    categories: ["data-table-examples"],
    deps: ["@cilo/data-table", "@cilo/data-table-expand-column", "utils"],
    npm: ["@tanstack/react-table"],
  }),
];
