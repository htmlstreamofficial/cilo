import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  DataTableGroupingMenu,
  groupedCell,
  groupingFeatures,
} from "@/components/ui/cilo/data-table/data-table-grouping";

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

const features = tableFeatures({ ...dataTableMeta, ...groupingFeatures });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: "Status",
    cell: groupedCell((info) => (
      <span className="capitalize">{info.getValue()}</span>
    )),
    aggregationFn: "count",
  }),
  columnHelper.accessor("method", {
    header: "Method",
    cell: groupedCell((info) => (
      <span className="capitalize">{info.getValue()}</span>
    )),
  }),
  columnHelper.accessor("email", {
    header: "Email",
    enableGrouping: false,
    cell: groupedCell(),
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    enableGrouping: false,
    aggregationFn: "sum",
    cell: (info) => (
      <span className="font-medium tabular-nums">
        {money.format(info.getValue())}
      </span>
    ),
    aggregatedCell: (info) => (
      <span className="font-medium tabular-nums">
        {money.format(info.getValue<number>())}
      </span>
    ),
    meta: { align: "end" },
  }),
]);

function Payments({
  grouping,
  multiple,
}: {
  grouping: string[];
  multiple: boolean;
}) {
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    initialState: { grouping, expanded: grouping.length > 0 ? true : {} },
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTableGroupingMenu table={table} multiple={multiple} />
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Grouping",
  component: Payments,
  args: { grouping: [], multiple: true },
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

export const GroupedByStatus: Story = { args: { grouping: ["status"] } };

export const Nested: Story = { args: { grouping: ["status", "method"] } };

export const OneColumnAtATime: Story = {
  args: { grouping: ["method"], multiple: false },
};
