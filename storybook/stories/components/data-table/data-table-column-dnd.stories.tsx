import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { arrayMove } from "@dnd-kit/sortable";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type ColumnPinningState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  columnOrderFeatures,
  DataTableColumnDnd,
  withColumnDragHandle,
} from "@/components/ui/cilo/data-table/data-table-column-dnd";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import { pinningFeatures } from "@/components/ui/cilo/data-table/data-table-pin-menu";
import {
  createDragHandleColumn,
  DataTableDraggableRow,
  DataTableRowDnd,
} from "@/components/ui/cilo/data-table/data-table-row-dnd";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Payment {
  id: string;
  email: string;
  status: string;
  method: string;
  amount: number;
}

const PAYMENTS: Payment[] = [
  {
    id: "m5gr84i9",
    email: "ken99@example.com",
    status: "success",
    method: "Card",
    amount: 316,
  },
  {
    id: "3u1reuv4",
    email: "abe45@example.com",
    status: "success",
    method: "Transfer",
    amount: 242,
  },
  {
    id: "derv1ws0",
    email: "monserrat44@example.com",
    status: "processing",
    method: "Card",
    amount: 837,
  },
  {
    id: "5kma53ae",
    email: "silas22@example.com",
    status: "success",
    method: "Wallet",
    amount: 874,
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    method: "Transfer",
    amount: 721,
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...columnOrderFeatures,
  ...pinningFeatures,
  ...selectionFeatures,
  ...sortingFeatures,
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = withColumnDragHandle(
  columnHelper.columns([
    createSelectColumn<typeof features, Payment>(),
    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => <span className="capitalize">{info.getValue()}</span>,
    }),
    columnHelper.accessor("email", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Email" />
      ),
      // pinningFeatures size the columns: the longest address fits in this one.
      size: 260,
      meta: { label: "Email" },
    }),
    columnHelper.accessor("method", { header: "Method" }),
    columnHelper.accessor("amount", {
      header: "Amount",
      meta: { align: "end" },
      cell: (info) => (
        <span className="font-medium">{money.format(info.getValue())}</span>
      ),
    }),
  ]),
);

function Payments({ pinning }: { pinning?: ColumnPinningState }) {
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    initialState: pinning ? { columnPinning: pinning } : undefined,
  });

  return (
    <DataTableColumnDnd table={table}>
      <DataTable table={table} />
    </DataTableColumnDnd>
  );
}

const rowFeatures = tableFeatures({ ...dataTableMeta, ...columnOrderFeatures });
const rowHelper = createColumnHelper<typeof rowFeatures, Payment>();
const rowColumns = withColumnDragHandle(
  rowHelper.columns([
    createDragHandleColumn<typeof rowFeatures, Payment>({
      getRowLabel: (row) => row.original.email,
    }),
    rowHelper.accessor("status", {
      header: "Status",
      cell: (info) => <span className="capitalize">{info.getValue()}</span>,
    }),
    rowHelper.accessor("email", { header: "Email" }),
    rowHelper.accessor("method", { header: "Method" }),
    rowHelper.accessor("amount", {
      header: "Amount",
      meta: { align: "end" },
      cell: (info) => (
        <span className="font-medium">{money.format(info.getValue())}</span>
      ),
    }),
  ]),
);

// Row drag and drop on the same table: each part keeps its own handles.
function DraggablePayments() {
  const [data, setData] = React.useState(PAYMENTS);
  const table = useTable({
    features: rowFeatures,
    columns: rowColumns,
    data,
    getRowId: (row) => row.id,
  });

  return (
    <DataTableColumnDnd table={table}>
      <DataTableRowDnd
        table={table}
        getRowLabel={(row) => row.original.email}
        onReorder={(activeId, overId) =>
          setData((rows) =>
            arrayMove(
              rows,
              rows.findIndex((row) => row.id === activeId),
              rows.findIndex((row) => row.id === overId),
            ),
          )
        }
      >
        <DataTable table={table} rowComponent={DataTableDraggableRow} />
      </DataTableRowDnd>
    </DataTableColumnDnd>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Column Drag and Drop",
  component: Payments,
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

// Drag a grip, or focus it and press space, the arrow keys and space again.
export const Default: Story = {};

// Status is pinned to the start: it has no grip and the others move around it.
export const PinnedColumn: Story = {
  args: { pinning: { start: ["status"], end: [] } },
};

// The grips in the headers move columns and the handles in the first column move rows.
export const WithRowDragAndDrop: Story = {
  render: () => <DraggablePayments />,
};
