import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  cellSelectionFeatures,
  cellSelectionTableProps,
  DataTableCellSelection,
  DataTableSelectableCell,
} from "@/components/ui/cilo/data-table/data-table-cell-selection";
import {
  editableCell,
  editingFeatures,
} from "@/components/ui/cilo/data-table/data-table-editable-cell";
import {
  DataTablePagination,
  paginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Payment {
  id: string;
  email: string;
  status: string;
  amount: number;
}

const PAYMENTS: Payment[] = [
  {
    id: "m5gr84i9",
    email: "ken99@example.com",
    status: "success",
    amount: 316,
  },
  {
    id: "3u1reuv4",
    email: "Abe45@example.com",
    status: "success",
    amount: 242,
  },
  {
    id: "derv1ws0",
    email: "Monserrat44@example.com",
    status: "processing",
    amount: 837,
  },
  {
    id: "5kma53ae",
    email: "Silas22@example.com",
    status: "success",
    amount: 874,
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    amount: 721,
  },
];

const STATUSES = [
  { label: "Pending", value: "pending" },
  { label: "Processing", value: "processing" },
  { label: "Success", value: "success" },
  { label: "Failed", value: "failed" },
];

const amount = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const STATUS_CELL = editableCell<Payment, string>({
  input: "select",
  options: STATUSES,
});

const EMAIL_CELL = editableCell<Payment, string>({
  validate: (value) =>
    value.includes("@") ? undefined : "Enter an email address.",
});

const AMOUNT_CELL = editableCell<Payment, number>({
  input: "number",
  format: (value) => amount.format(value),
  validate: (value) =>
    value !== null && value >= 0 ? undefined : "Enter an amount of 0 or more.",
});

const features = tableFeatures({ ...editingFeatures, ...dataTableMeta });
const columnHelper = createColumnHelper<typeof features, Payment>();

const columns = columnHelper.columns([
  columnHelper.accessor("status", { header: "Status", ...STATUS_CELL }),
  columnHelper.accessor("email", { header: "Email", ...EMAIL_CELL }),
  columnHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    ...AMOUNT_CELL,
  }),
]);

const gridFeatures = tableFeatures({
  ...editingFeatures,
  ...cellSelectionFeatures,
  ...dataTableMeta,
});
const gridHelper = createColumnHelper<typeof gridFeatures, Payment>();

const gridColumns = gridHelper.columns([
  gridHelper.accessor("status", { header: "Status", ...STATUS_CELL }),
  gridHelper.accessor("email", { header: "Email", ...EMAIL_CELL }),
  gridHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    ...AMOUNT_CELL,
  }),
]);

function Payments({ enableCellEditing }: { enableCellEditing: boolean }) {
  const [data, setData] = React.useState(PAYMENTS);
  const table = useTable({
    features,
    columns,
    data,
    getRowId: (row) => row.id,
    enableCellEditing,
    onCellEdit: (rowId, columnId, value) =>
      setData((rows) =>
        rows.map((row) =>
          row.id === rowId ? { ...row, [columnId]: value } : row,
        ),
      ),
  });

  return <DataTable table={table} />;
}

// The same cells in a cell selection: the grid holds one tab stop, and Enter or F2 edits.
function PaymentsGrid() {
  const [data, setData] = React.useState(PAYMENTS);
  const table = useTable({
    features: gridFeatures,
    columns: gridColumns,
    data,
    getRowId: (row) => row.id,
    // The rows keep their ids, so an edit keeps the selection rather than clearing it.
    autoResetCellSelection: false,
    onCellEdit: (rowId, columnId, value) =>
      setData((rows) =>
        rows.map((row) =>
          row.id === rowId ? { ...row, [columnId]: value } : row,
        ),
      ),
  });

  return (
    <DataTableCellSelection table={table}>
      <DataTable
        table={table}
        cellComponent={DataTableSelectableCell}
        tableProps={{ ...cellSelectionTableProps, "aria-label": "Payments" }}
      />
    </DataTableCellSelection>
  );
}

const pagedFeatures = tableFeatures({
  ...editingFeatures,
  ...paginationFeatures,
  ...dataTableMeta,
});
const pagedHelper = createColumnHelper<typeof pagedFeatures, Payment>();

const pagedColumns = pagedHelper.columns([
  pagedHelper.accessor("status", { header: "Status", ...STATUS_CELL }),
  pagedHelper.accessor("email", { header: "Email", ...EMAIL_CELL }),
  pagedHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    ...AMOUNT_CELL,
  }),
]);

// Two rows a page: an edit left on a page is saved as the page turns, or waits there with
// its message when it cannot be kept, and never takes focus from the pagination.
function PagedPayments() {
  const [data, setData] = React.useState(PAYMENTS);
  const table = useTable({
    features: pagedFeatures,
    columns: pagedColumns,
    data,
    getRowId: (row) => row.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 2 } },
    // An edit changes the data, which would send the table back to its first page.
    autoResetPageIndex: false,
    onCellEdit: (rowId, columnId, value) =>
      setData((rows) =>
        rows.map((row) =>
          row.id === rowId ? { ...row, [columnId]: value } : row,
        ),
      ),
  });

  return (
    <div className="flex flex-col gap-4">
      <DataTable table={table} />
      <DataTablePagination table={table} pageSizes={[2, 5]} />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Editable Cell",
  component: Payments,
  args: { enableCellEditing: true },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Payments>;

// A click, Enter or F2 edits a cell; Enter or leaving it commits, Escape cancels.
export const Default: Story = {};

// Editing turned off for the table: the same cells show their values only.
export const ReadOnly: Story = { args: { enableCellEditing: false } };

// Arrows move the active cell, Enter or F2 opens its editor, and a key that closes the editor
// returns focus to the cell; Shift or Ctrl+click selects without editing.
export const InCellSelection: Story = { render: () => <PaymentsGrid /> };

// Type an amount of -1 and turn the page: the refused draft is there with its message when
// you come back, while focus stays on the pagination.
export const Paged: Story = { render: () => <PagedPayments /> };
