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
  {
    id: "p0r8k2wd",
    email: "noah.k@example.com",
    status: "pending",
    amount: 129,
  },
];

const features = tableFeatures({ ...cellSelectionFeatures, ...dataTableMeta });
const columnHelper = createColumnHelper<typeof features, Payment>();
const amount = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: ({ getValue }) => amount.format(getValue()),
    meta: { align: "end" },
  }),
]);

function Payments({ drag }: { drag: boolean }) {
  // The last copy's text, or false when the clipboard refused it.
  const [copied, setCopied] = React.useState<string | false | null>(null);
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    enableCellSelectionDrag: drag,
  });
  const count = table.getSelectedCellCount();

  return (
    <div className="flex flex-col gap-2">
      <DataTableCellSelection
        onCopy={(text) => setCopied(text)}
        onCopyError={() => setCopied(false)}
      >
        <DataTable
          table={table}
          cellComponent={DataTableSelectableCell}
          tableProps={{ ...cellSelectionTableProps, "aria-label": "Payments" }}
        />
      </DataTableCellSelection>
      <p aria-live="polite" className="text-sm text-muted-foreground">
        {count === 1 ? "1 cell selected" : `${count} cells selected`}
        {copied === false && ", copy failed"}
        {typeof copied === "string" &&
          `, ${copied.split("\n").length} rows copied`}
      </p>
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Cell Selection",
  component: Payments,
  args: { drag: true },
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

// Click a cell and drag, or Shift+click, to select a rectangle; Ctrl or Cmd+C copies it.
// Home and End go to a row's ends, with Ctrl or Cmd the grid's first and last cell.
export const Default: Story = {};

// Without dragging, a range grows by Shift+click or Shift+arrow keys only.
export const WithoutDrag: Story = { args: { drag: false } };

// Right to left the arrow keys follow the reading direction; Home is still a row's start.
export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
