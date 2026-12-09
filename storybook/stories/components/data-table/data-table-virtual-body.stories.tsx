import type { Meta, StoryObj } from "@storybook/react-vite";
import * as React from "react";
import {
  createColumnHelper,
  rowPinningFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableHeader,
} from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import { createRowPinColumn } from "@/components/ui/cilo/data-table/data-table-row-pinning";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import { DataTableVirtualBody } from "@/components/ui/cilo/data-table/data-table-virtual-body";

interface Payment {
  id: string;
  email: string;
  status: string;
  amount: number;
  note: string;
}

const STATUSES = ["success", "processing", "failed", "pending"];
const NAMES = ["ken", "abe", "monserrat", "silas", "carmella", "noah", "ivy"];
const NOTES = [
  "Paid on time.",
  "Customer asked for a split invoice; the second half is due at the end of the quarter.",
  "Card declined twice.",
  "Refund requested for one line item, waiting on the warehouse to confirm the return before it is issued.",
];

// 10 000 rows, the same on every load.
const PAYMENTS: Payment[] = Array.from({ length: 10_000 }, (_, index) => ({
  id: `pay-${index}`,
  email: `${NAMES[index % NAMES.length]}${index}@example.com`,
  status: STATUSES[(index * 7) % STATUSES.length]!,
  amount: ((index * 7919) % 100_000) / 100,
  note: NOTES[(index * 3) % NOTES.length]!,
}));

const features = tableFeatures({
  ...sortingFeatures,
  ...dataTableMeta,
  rowPinningFeature,
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const amount = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
  }),
  columnHelper.accessor("amount", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Amount" />
    ),
    cell: ({ getValue }) => amount.format(getValue()),
    meta: { align: "end" },
  }),
]);

const columnsWithNotes = columnHelper.columns([
  ...columns,
  columnHelper.accessor("note", {
    header: "Note",
    cell: (info) => (
      <span className="block max-w-64 whitespace-normal">
        {info.getValue()}
      </span>
    ),
  }),
]);

function Payments({ notes }: { notes: boolean }) {
  const table = useTable({
    features,
    columns: notes ? columnsWithNotes : columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
  });

  return (
    <DataTable table={table} className="max-h-96">
      <DataTableHeader sticky />
      <DataTableVirtualBody estimateSize={() => 41} measure={notes} />
    </DataTable>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Virtual Body",
  component: Payments,
  args: { notes: false },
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

// 10 000 rows sort and scroll under a sticky header, only those in view drawn.
export const Default: Story = {};

// Notes wrap to different heights, so every drawn row is measured.
export const MeasuredRows: Story = { args: { notes: true } };

const pinnedColumns = columnHelper.columns([
  createRowPinColumn<typeof features, Payment>({
    getRowLabel: (row) => row.original.email,
    bottom: true,
  }),
  ...columns,
]);

function PinnedPayments() {
  const table = useTable({
    features,
    columns: pinnedColumns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    initialState: { rowPinning: { top: ["pay-42"], bottom: ["pay-9999"] } },
  });

  return (
    <DataTable table={table} className="max-h-96">
      <DataTableHeader sticky />
      <DataTableVirtualBody estimateSize={() => 41} />
    </DataTable>
  );
}

// A row pinned to the top and one to the bottom stay in view; only the rows between scroll.
// Unpinned, a row goes back to its place: the body scrolls there and focus follows it.
export const PinnedRows: Story = { render: () => <PinnedPayments /> };

function SwappedPayments() {
  const [virtual, setVirtual] = React.useState(true);
  const table = useTable({
    features,
    columns,
    data: PAYMENTS.slice(0, 200),
    getRowId: (row) => row.id,
  });

  return (
    <div className="flex flex-col gap-4">
      <Button
        variant="outline"
        className="self-start"
        onClick={() => setVirtual(!virtual)}
      >
        {virtual ? "Draw every row" : "Draw the rows in view"}
      </Button>
      <DataTable table={table} className="max-h-96">
        <DataTableHeader sticky />
        {virtual ? (
          <DataTableVirtualBody estimateSize={() => 41} />
        ) : (
          <DataTableBody />
        )}
      </DataTable>
    </div>
  );
}

// Swapped for a plain body, the table drops the row count and the header's row place the
// virtual body gave it; swapped back, it gives them again.
export const SwappedForPlainBody: Story = {
  render: () => <SwappedPayments />,
};
