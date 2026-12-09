import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type SortingState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  DataTableSortMenu,
  multiSortFeatures,
} from "@/components/ui/cilo/data-table/data-table-sort-menu";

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
    method: "card",
    amount: 316,
  },
  {
    id: "3u1reuv4",
    email: "abe45@example.com",
    status: "success",
    method: "transfer",
    amount: 242,
  },
  {
    id: "derv1ws0",
    email: "monserrat44@example.com",
    status: "processing",
    method: "card",
    amount: 837,
  },
  {
    id: "5kma53ae",
    email: "silas22@example.com",
    status: "success",
    method: "card",
    amount: 874,
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    method: "transfer",
    amount: 721,
  },
  {
    id: "p0d8x2qa",
    email: "noor@example.com",
    status: "processing",
    method: "transfer",
    amount: 158,
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta, ...multiSortFeatures });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  columnHelper.accessor("method", {
    header: "Method",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => (
      <span className="font-medium tabular-nums">
        {money.format(info.getValue())}
      </span>
    ),
    meta: { align: "end" },
  }),
]);

function Payments({
  sorting,
  enableMultiSort,
}: {
  sorting: SortingState;
  enableMultiSort: boolean;
}) {
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    enableMultiSort,
    initialState: { sorting },
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center gap-2">
        <DataTableSortMenu table={table} />
      </div>
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Sort Menu",
  component: Payments,
  args: { sorting: [], enableMultiSort: true },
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

export const SortedByStatusThenAmount: Story = {
  args: {
    sorting: [
      { id: "status", desc: false },
      { id: "amount", desc: true },
    ],
  },
};

export const SingleSort: Story = {
  args: { sorting: [{ id: "email", desc: false }], enableMultiSort: false },
};
