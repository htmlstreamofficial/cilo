import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnPinMenu,
  pinningFeatures,
} from "@/components/ui/cilo/data-table/data-table-pin-menu";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Payment {
  id: string;
  email: string;
  status: string;
  method: string;
  date: string;
  amount: number;
}

const PAYMENTS: Payment[] = [
  {
    id: "m5gr84i9",
    email: "ken99@example.com",
    status: "success",
    method: "Card",
    date: "2026-10-02",
    amount: 316,
  },
  {
    id: "3u1reuv4",
    email: "abe45@example.com",
    status: "success",
    method: "Transfer",
    date: "2026-10-05",
    amount: 242,
  },
  {
    id: "derv1ws0",
    email: "monserrat44@example.com",
    status: "processing",
    method: "Card",
    date: "2026-10-11",
    amount: 837,
  },
  {
    id: "5kma53ae",
    email: "silas22@example.com",
    status: "success",
    method: "Wallet",
    date: "2026-10-17",
    amount: 874,
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    method: "Card",
    date: "2026-10-23",
    amount: 721,
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta, ...pinningFeatures });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("email", {
    meta: { label: "Email" },
    size: 240,
    header: ({ column }) => (
      <div className="flex items-center justify-between gap-2">
        Email
        <DataTableColumnPinMenu column={column} />
      </div>
    ),
  }),
  columnHelper.accessor("status", {
    meta: { label: "Status" },
    size: 160,
    header: ({ column }) => (
      <div className="flex items-center justify-between gap-2">
        Status
        <DataTableColumnPinMenu column={column} />
      </div>
    ),
  }),
  columnHelper.accessor("method", {
    meta: { label: "Method" },
    size: 160,
    header: ({ column }) => (
      <div className="flex items-center justify-between gap-2">
        Method
        <DataTableColumnPinMenu column={column} />
      </div>
    ),
  }),
  columnHelper.accessor("date", {
    meta: { label: "Date" },
    size: 160,
    header: ({ column }) => (
      <div className="flex items-center justify-between gap-2">
        Date
        <DataTableColumnPinMenu column={column} />
      </div>
    ),
  }),
  columnHelper.accessor("amount", {
    meta: { label: "Amount", align: "end" },
    size: 160,
    header: ({ column }) => (
      <div className="flex items-center justify-end gap-2">
        Amount
        <DataTableColumnPinMenu column={column} />
      </div>
    ),
    cell: (info) => money.format(info.getValue()),
  }),
]);

function Payments({ data }: { data: Payment[] }) {
  const table = useTable({
    features,
    columns,
    data,
    initialState: { columnPinning: { start: ["email"], end: ["amount"] } },
  });

  return <DataTable table={table} />;
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Pin Menu",
  component: Payments,
  args: { data: PAYMENTS },
  decorators: [
    (Story) => (
      <div className="w-full max-w-xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Payments>;

// Email is pinned to the start and Amount to the end; the columns between scroll under them.
export const Default: Story = {};
