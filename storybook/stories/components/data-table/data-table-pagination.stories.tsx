import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  rowSelectionFeature,
  tableFeatures,
  useTable,
  type PaginationState,
} from "@tanstack/react-table";

import { Checkbox } from "@/components/ui/checkbox";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTablePagination,
  manualPaginationFeatures,
  paginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";

interface Order {
  id: string;
  customer: string;
  total: number;
}

const CUSTOMERS = ["Acme", "Globex", "Initech", "Umbrella", "Hooli"];

const ORDERS: Order[] = Array.from({ length: 64 }, (_, index) => ({
  id: `ORD-${1001 + index}`,
  customer: CUSTOMERS[index % CUSTOMERS.length]!,
  total: 40 + ((index * 37) % 900),
}));

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...paginationFeatures, rowSelectionFeature });
const columnHelper = createColumnHelper<typeof features, Order>();
const columns = columnHelper.columns([
  columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={
          table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  }),
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", { header: "Customer" }),
  columnHelper.accessor("total", {
    header: "Total",
    cell: (info) => money.format(info.getValue()),
  }),
]);

function Orders({ pageSizes }: { pageSizes?: number[] }) {
  const table = useTable({
    features,
    columns,
    data: ORDERS,
    getRowId: (row) => row.id,
  });

  return (
    <div className="flex flex-col gap-4">
      <DataTable table={table} />
      <DataTablePagination table={table} pageSizes={pageSizes} />
    </div>
  );
}

const meta: Meta<typeof Orders> = {
  title: "Components/Data Table/Pagination",
  component: Orders,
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

export const PageSizes: Story = { args: { pageSizes: [5, 15, 30] } };

const serverFeatures = tableFeatures({ ...manualPaginationFeatures });
const serverHelper = createColumnHelper<typeof serverFeatures, Order>();
const serverColumns = serverHelper.columns([
  serverHelper.accessor("id", { header: "Order" }),
  serverHelper.accessor("customer", { header: "Customer" }),
]);

// The server pages: the table holds one page of rows and rowCount names them all.
function ServerOrders() {
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const start = pagination.pageIndex * pagination.pageSize;
  const table = useTable({
    features: serverFeatures,
    columns: serverColumns,
    data: ORDERS.slice(start, start + pagination.pageSize),
    manualPagination: true,
    rowCount: ORDERS.length,
    state: { pagination },
    onPaginationChange: setPagination,
  });

  return (
    <div className="flex flex-col gap-4">
      <DataTable table={table} />
      <DataTablePagination table={table} />
    </div>
  );
}

export const ServerPaging: StoryObj<typeof ServerOrders> = {
  render: () => <ServerOrders />,
};
