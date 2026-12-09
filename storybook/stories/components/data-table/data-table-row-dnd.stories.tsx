import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { arrayMove } from "@dnd-kit/sortable";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createDragHandleColumn,
  DataTableDraggableRow,
  DataTableRowDnd,
} from "@/components/ui/cilo/data-table/data-table-row-dnd";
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
  {
    id: "x7t3m1qa",
    email: "ivy.lane@example.com",
    status: "success",
    amount: 580,
  },
  {
    id: "c9e2v6zh",
    email: "omar.f@example.com",
    status: "processing",
    amount: 412,
  },
];

const features = tableFeatures({ ...dataTableMeta });
const columnHelper = createColumnHelper<typeof features, Payment>();
const amount = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const columns = columnHelper.columns([
  createDragHandleColumn<typeof features, Payment>({
    getRowLabel: (row) => row.original.email,
  }),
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

function Payments({ disabled }: { disabled: boolean }) {
  const [data, setData] = React.useState(PAYMENTS);
  const table = useTable({
    features,
    columns,
    data,
    getRowId: (row) => row.id,
  });

  return (
    <DataTableRowDnd
      table={table}
      getRowLabel={(row) => row.original.email}
      disabled={disabled}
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
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Row Drag and Drop",
  component: Payments,
  args: { disabled: false },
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

// Drag a row by its handle, or focus the handle and press space, the arrows and space.
export const Default: Story = {};

// Every handle disabled, as while the table is sorted.
export const Disabled: Story = { args: { disabled: true } };
