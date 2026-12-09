import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  metaHelper,
  tableFeatures,
  useTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  advancedFilter,
  advancedFilterFeatures,
  DataTableFilterMenu,
  type DataTableFilterMenuMeta,
} from "@/components/ui/cilo/data-table/data-table-filter-menu";
import type { DataTableColumnMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Order {
  id: string;
  customer: string;
  placed: string;
  status: string;
  paid: boolean;
  total: number;
}

const ORDERS: Order[] = [
  {
    id: "ORD-2041",
    customer: "Harbor Supply",
    placed: "2026-03-02",
    status: "open",
    paid: true,
    total: 1280,
  },
  {
    id: "ORD-2042",
    customer: "Northwind Labs",
    placed: "2026-03-06",
    status: "shipped",
    paid: false,
    total: 640,
  },
  {
    id: "ORD-2043",
    customer: "Pine & Oak",
    placed: "2026-03-09",
    status: "open",
    paid: false,
    total: 2150,
  },
  {
    id: "ORD-2044",
    customer: "Lumen Studio",
    placed: "2026-03-13",
    status: "closed",
    paid: true,
    total: 415,
  },
  {
    id: "ORD-2045",
    customer: "Atlas Freight",
    placed: "2026-03-17",
    status: "shipped",
    paid: true,
    total: 3900,
  },
  {
    id: "ORD-2046",
    customer: "Copperline",
    placed: "2026-03-21",
    status: "open",
    paid: false,
    total: 760,
  },
  {
    id: "ORD-2047",
    customer: "Fieldstone",
    placed: "2026-03-26",
    status: "closed",
    paid: true,
    total: 1825,
  },
  {
    id: "ORD-2048",
    customer: "Kestrel Works",
    placed: "2026-04-03",
    status: "shipped",
    paid: false,
    total: 2470,
  },
];

const STATUSES = [
  { label: "Open", value: "open" },
  { label: "Shipped", value: "shipped" },
  { label: "Closed", value: "closed" },
];

const DAY = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
const MONEY = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({
  columnMeta: metaHelper<DataTableColumnMeta & DataTableFilterMenuMeta>(),
  ...advancedFilterFeatures,
});
const columnHelper = createColumnHelper<typeof features, Order>();
const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", {
    header: "Customer",
    ...advancedFilter({ label: "Customer" }),
  }),
  columnHelper.accessor("placed", {
    header: "Placed",
    cell: (info) => DAY.format(new Date(`${info.getValue()}T00:00`)),
    ...advancedFilter({ label: "Placed", variant: "date" }),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) =>
      STATUSES.find((status) => status.value === info.getValue())?.label,
    ...advancedFilter({ label: "Status", options: STATUSES }),
  }),
  columnHelper.accessor("paid", {
    header: "Paid",
    cell: (info) => (info.getValue() ? "Yes" : "No"),
    ...advancedFilter({ label: "Paid" }),
  }),
  columnHelper.accessor("total", {
    header: "Total",
    cell: (info) => MONEY.format(info.getValue()),
    ...advancedFilter({
      label: "Total",
      variant: "number",
      meta: { align: "end" },
    }),
  }),
]);

function Orders({
  data,
  initial = [],
}: {
  data: Order[];
  initial?: ColumnFiltersState;
}) {
  const table = useTable({
    features,
    columns,
    data,
    initialState: { columnFilters: initial },
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <DataTableFilterMenu table={table} />
      </div>
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Orders> = {
  title: "Components/Data Table/Filter Menu",
  component: Orders,
  args: { data: ORDERS },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Orders>;

export const Default: Story = {};

// Two rules set up front: open or shipped orders of at least $1,000.
export const WithRules: Story = {
  args: {
    initial: [
      {
        id: "status",
        value: [
          {
            id: 1,
            variant: "option",
            operator: "anyOf",
            value: ["open", "shipped"],
          },
        ],
      },
      {
        id: "total",
        value: [{ id: 2, variant: "number", operator: "gte", value: 1000 }],
      },
    ],
  },
};
