import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  columnVisibilityFeature,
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
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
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

// Sorting and column visibility: every header but Status sorts, and the menu offers Hide.
const features = tableFeatures({
  ...dataTableMeta,
  ...sortingFeatures,
  columnVisibilityFeature,
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    enableSorting: false,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
  }),
  columnHelper.accessor("email", {
    meta: { label: "Email" },
    header: ({ column }) => <DataTableColumnHeader column={column} />,
  }),
  columnHelper.accessor("amount", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Amount" />
    ),
    cell: (info) => money.format(info.getValue()),
  }),
]);

function Payments({ data }: { data: Payment[] }) {
  const table = useTable({
    features,
    columns,
    data,
    initialState: { sorting: [{ id: "amount", desc: true }] },
  });

  return <DataTable table={table} />;
}

// Row selection: once Email is hidden no other header holds a button, so focus moves to
// the select-all checkbox.
const selectable = tableFeatures({
  ...dataTableMeta,
  ...sortingFeatures,
  ...selectionFeatures,
  columnVisibilityFeature,
});
const selectableHelper = createColumnHelper<typeof selectable, Payment>();
const selectableColumns = selectableHelper.columns([
  createSelectColumn<typeof selectable, Payment>({
    getRowLabel: (row) => `Select ${row.original.email}`,
  }),
  selectableHelper.accessor("email", {
    meta: { label: "Email" },
    header: ({ column }) => <DataTableColumnHeader column={column} />,
  }),
  selectableHelper.accessor("status", {
    header: "Status",
    enableSorting: false,
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
]);

function SelectablePayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: selectable,
    columns: selectableColumns,
    data,
  });

  return <DataTable table={table} />;
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Column Header",
  component: Payments,
  args: { data: PAYMENTS },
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

export const WithRowSelection: Story = {
  render: (args) => <SelectablePayments {...args} />,
};
