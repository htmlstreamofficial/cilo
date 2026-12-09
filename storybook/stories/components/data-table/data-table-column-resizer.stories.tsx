import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type ColumnResizeMode,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import {
  resizingFeatures,
  withColumnResizer,
} from "@/components/ui/cilo/data-table/data-table-column-resizer";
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
    email: "abe45@example.com",
    status: "success",
    amount: 242,
  },
  {
    id: "derv1ws0",
    email: "monserrat44@example.com",
    status: "processing",
    amount: 837,
  },
  {
    id: "5kma53ae",
    email: "silas22@example.com",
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

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...resizingFeatures,
  ...sortingFeatures,
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = withColumnResizer(
  columnHelper.columns([
    columnHelper.accessor("status", {
      header: "Status",
      size: 140,
      minSize: 100,
      cell: (info) => <span className="capitalize">{info.getValue()}</span>,
    }),
    columnHelper.accessor("email", {
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Email" />
      ),
      size: 260,
      minSize: 160,
      meta: { label: "Email" },
      cell: (info) => <span className="block truncate">{info.getValue()}</span>,
    }),
    columnHelper.accessor("amount", {
      header: "Amount",
      size: 120,
      maxSize: 200,
      meta: { align: "end" },
      cell: (info) => (
        <span className="font-medium">{money.format(info.getValue())}</span>
      ),
    }),
  ]),
);

// A group header sizes its columns together, each stopping at its own minimum.
const groupedColumns = withColumnResizer(
  columnHelper.columns([
    columnHelper.group({
      id: "payment",
      header: "Payment",
      columns: columnHelper.columns([
        columnHelper.accessor("status", {
          header: "Status",
          size: 140,
          minSize: 120,
          cell: (info) => <span className="capitalize">{info.getValue()}</span>,
        }),
        columnHelper.accessor("email", {
          header: "Email",
          size: 260,
          minSize: 60,
          cell: (info) => (
            <span className="block truncate">{info.getValue()}</span>
          ),
        }),
      ]),
    }),
    columnHelper.accessor("amount", {
      header: "Amount",
      size: 120,
      maxSize: 200,
      meta: { align: "end" },
      cell: (info) => (
        <span className="font-medium">{money.format(info.getValue())}</span>
      ),
    }),
  ]),
);

function Payments({
  mode,
  grouped = false,
}: {
  mode: ColumnResizeMode;
  grouped?: boolean;
}) {
  const table = useTable({
    features,
    columns: grouped ? groupedColumns : columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    columnResizeMode: mode,
  });

  return <DataTable table={table} />;
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Column Resizer",
  component: Payments,
  args: { mode: "onChange" },
  argTypes: {
    mode: { control: "inline-radio", options: ["onChange", "onEnd"] },
  },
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

export const Default: Story = {};

// The width follows on release; until then the handle shows where the edge will land.
export const OnEnd: Story = { args: { mode: "onEnd" } };

// A page read right to left: the handle sits on each column's left edge, dragging it
// leftward or pressing ArrowLeft widens the column.
export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};

// Home takes the group to the sum of its columns' minimums.
export const ColumnGroups: Story = { args: { grouped: true } };
