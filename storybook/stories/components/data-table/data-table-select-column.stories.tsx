import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  createExpandedRowModel,
  createPaginatedRowModel,
  rowExpandingFeature,
  rowPaginationFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";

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
  ...selectionFeatures,
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  createSelectColumn<typeof features, Payment>({
    getRowLabel: (row) => `Select ${row.original.email}`,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    cell: (info) => (
      <span className="font-medium">{money.format(info.getValue())}</span>
    ),
  }),
]);

function Payments({
  pageSize,
  failedLocked,
}: {
  pageSize: number;
  failedLocked: boolean;
}) {
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    enableRowSelection: (row) =>
      !failedLocked || row.original.status !== "failed",
    initialState: { pagination: { pageIndex: 0, pageSize } },
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTable table={table} />
      <div className="flex items-center justify-end gap-2">
        <table.Subscribe selector={(state) => state}>
          {() => (
            <>
              <div className="flex-1 text-sm text-muted-foreground">
                {table.getSelectedRowModel().rows.length} of{" "}
                {table.getPrePaginatedRowModel().rows.length} row(s) selected.
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.previousPage()}
                disabled={!table.getCanPreviousPage()}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => table.nextPage()}
                disabled={!table.getCanNextPage()}
              >
                Next
              </Button>
            </>
          )}
        </table.Subscribe>
      </div>
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Select Column",
  component: Payments,
  args: { pageSize: 10, failedLocked: false },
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

// Select all covers the page in view; the other page keeps its own selection.
export const PageScoped: Story = { args: { pageSize: 3 } };

// Failed payments cannot be selected: their checkboxes are disabled and select-all skips them.
export const Locked: Story = { args: { failedLocked: true } };

interface Account {
  id: string;
  email: string;
  amount: number;
  payments?: Account[];
}

const ACCOUNTS: Account[] = [
  {
    id: "acme",
    email: "billing@acme.example",
    amount: 1153,
    payments: [
      { id: "m5gr84i9", email: "ken99@example.com", amount: 316 },
      { id: "derv1ws0", email: "monserrat44@example.com", amount: 837 },
    ],
  },
  {
    id: "globex",
    email: "accounts@globex.example",
    amount: 1116,
    payments: [
      { id: "3u1reuv4", email: "abe45@example.com", amount: 242 },
      { id: "5kma53ae", email: "silas22@example.com", amount: 874 },
    ],
  },
];

const nestedFeatures = tableFeatures({
  ...selectionFeatures,
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel(),
});
const nestedHelper = createColumnHelper<typeof nestedFeatures, Account>();
const nestedColumns = nestedHelper.columns([
  createSelectColumn<typeof nestedFeatures, Account>({
    getRowLabel: (row) => `Select ${row.original.email}`,
  }),
  nestedHelper.accessor("email", {
    header: "Email",
    cell: ({ row, getValue }) => (
      <span className={cn(row.depth > 0 && "ps-6")}>{getValue()}</span>
    ),
  }),
  nestedHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    cell: (info) => (
      <span className="font-medium">{money.format(info.getValue())}</span>
    ),
  }),
]);

function Accounts() {
  const table = useTable({
    features: nestedFeatures,
    columns: nestedColumns,
    data: ACCOUNTS,
    getRowId: (row) => row.id,
    getSubRows: (row) => row.payments,
    initialState: { expanded: true },
  });

  return <DataTable table={table} />;
}

// An account's checkbox sums up its payments: mixed while only some are selected, checked
// once all are; a click on a mixed one selects the rest.
export const Nested: Story = { render: () => <Accounts /> };
