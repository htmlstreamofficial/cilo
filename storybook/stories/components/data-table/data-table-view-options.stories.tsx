import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  DataTableViewOptions,
  visibilityFeatures,
} from "@/components/ui/cilo/data-table/data-table-view-options";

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

const features = tableFeatures({ ...dataTableMeta, ...visibilityFeatures });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "Payment",
    enableHiding: false,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", {
    header: "Email",
    meta: { label: "Customer email" },
  }),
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

function Payments({ hidden }: { hidden: string[] }) {
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    initialState: {
      columnVisibility: Object.fromEntries(hidden.map((id) => [id, false])),
    },
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTableViewOptions table={table} />
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/View Options",
  component: Payments,
  args: { hidden: [] },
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

export const SomeHidden: Story = { args: { hidden: ["status", "email"] } };
