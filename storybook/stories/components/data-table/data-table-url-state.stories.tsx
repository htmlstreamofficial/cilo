import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import {
  facetedFilter,
  facetedFilterFeatures,
} from "@/components/ui/cilo/data-table/data-table-faceted-filter";
import {
  DataTablePagination,
  paginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  useDataTableUrlState,
  type DataTableUrlStateOptions,
} from "@/hooks/cilo/data-table/use-data-table-url-state";

interface Order {
  id: string;
  customer: string;
  status: string;
  total: number;
}

const CUSTOMERS = ["Acme", "Globex", "Initech", "Umbrella", "Hooli"];
const STATUSES = ["pending", "paid", "refunded"];

const ORDERS: Order[] = Array.from({ length: 48 }, (_, index) => ({
  id: `ORD-${1001 + index}`,
  customer: CUSTOMERS[index % CUSTOMERS.length]!,
  status: STATUSES[(index * 7) % STATUSES.length]!,
  total: 40 + ((index * 37) % 900),
}));

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...sortingFeatures,
  ...paginationFeatures,
  ...filteringFeatures,
  ...facetedFilterFeatures,
});
const columnHelper = createColumnHelper<typeof features, Order>();
const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Order" />
    ),
  }),
  columnHelper.accessor("customer", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Customer" />
    ),
  }),
  columnHelper.accessor("status", {
    ...facetedFilter({
      label: "Status",
      options: STATUSES.map((status) => ({ label: status, value: status })),
    }),
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
  }),
  columnHelper.accessor("total", {
    meta: { label: "Total", align: "end" },
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Total" />
    ),
    cell: (info) => (
      <span className="tabular-nums">{money.format(info.getValue())}</span>
    ),
  }),
]);

const PAGE_SIZES = [10, 20];

function Orders(options: DataTableUrlStateOptions) {
  const url = useDataTableUrlState({
    columns: ["id", "customer", "status", "total"],
    pageSizes: PAGE_SIZES,
    ...options,
  });
  const table = useTable({
    features,
    columns,
    data: ORDERS,
    getRowId: (row) => row.id,
    ...url,
  });

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "customer", placeholder: "Filter customers..." }}
      />
      <DataTable table={table} />
      <DataTablePagination table={table} pageSizes={PAGE_SIZES} />
      <p className="text-sm text-muted-foreground">
        Query string:{" "}
        <code className="font-mono break-all text-foreground">
          {typeof window === "undefined" ? "" : window.location.search || "—"}
        </code>
      </p>
    </div>
  );
}

const meta: Meta<typeof Orders> = {
  title: "Components/Data Table/URL State",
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

// Every page, sort and filter is a history entry: the browser's back button walks them.
export const PushHistory: Story = { args: { history: "push" } };

// The defaults stay out of the URL: 20 rows sorted by total, highest first.
export const WithDefaults: Story = {
  args: {
    defaults: { pageSize: 20, sorting: [{ id: "total", desc: true }] },
  },
};

// Two tables under their own parameter names: paging the second keeps the first one's page,
// which leaves its page reset to TanStack.
export const TwoTables: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Orders resetPageOnChange={false} />
      <Orders
        keys={{
          page: "refundsPage",
          perPage: "refundsPerPage",
          sort: "refundsSort",
          globalFilter: "refundsQ",
          filterPrefix: "refunds.",
        }}
      />
    </div>
  ),
};
