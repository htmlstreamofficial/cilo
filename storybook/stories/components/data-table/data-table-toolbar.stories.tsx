import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  filterFn_equals,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  advancedFilter,
  advancedFilterFeatures,
  DataTableFilterMenu,
} from "@/components/ui/cilo/data-table/data-table-filter-menu";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import {
  dataTableMeta,
  type DataTableFilterProps,
} from "@/components/ui/cilo/data-table/data-table-types";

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

const STATUSES = ["success", "processing", "failed"];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// A filter as a filter part declares one: the column's value, picked from a row of buttons.
function StatusFilter({ column }: DataTableFilterProps<Payment>) {
  const value = column.getFilterValue();

  return (
    <div className="flex items-center gap-1">
      {STATUSES.map((status) => (
        <Button
          key={status}
          variant={value === status ? "secondary" : "outline"}
          size="sm"
          aria-pressed={value === status}
          onClick={() => column.setFilterValue(status)}
        >
          {status}
        </Button>
      ))}
    </div>
  );
}

const features = tableFeatures({ ...dataTableMeta, ...filteringFeatures });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => money.format(info.getValue()),
    meta: { align: "end" },
  }),
]);
const filteredColumns = columnHelper.columns([
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("status", {
    header: "Status",
    filterFn: filterFn_equals,
    meta: { filter: { Component: StatusFilter, label: "Status" } },
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => money.format(info.getValue()),
    meta: { align: "end" },
  }),
]);

const ruledFeatures = tableFeatures({
  ...dataTableMeta,
  ...advancedFilterFeatures,
});
const ruledHelper = createColumnHelper<typeof ruledFeatures, Payment>();
const ruledColumns = ruledHelper.columns([
  ruledHelper.accessor("email", {
    header: "Email",
    ...advancedFilter({ label: "Email" }),
  }),
  ruledHelper.accessor("status", {
    header: "Status",
    ...advancedFilter({
      label: "Status",
      options: STATUSES.map((status) => ({ label: status, value: status })),
    }),
  }),
  ruledHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => money.format(info.getValue()),
    ...advancedFilter({
      label: "Amount",
      variant: "number",
      meta: { align: "end" },
    }),
  }),
]);

// The filter menu in the toolbar: a rule still being written filters nothing, so the
// status reads out nothing until the rules applied or the count change.
function RuledPayments() {
  const table = useTable({
    features: ruledFeatures,
    columns: ruledColumns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
  });

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar table={table}>
        <DataTableFilterMenu table={table} />
      </DataTableToolbar>
      <DataTable table={table} />
    </div>
  );
}

function Payments({
  declared = false,
  actions = false,
  rules = false,
}: {
  declared?: boolean;
  actions?: boolean;
  rules?: boolean;
}) {
  if (rules) return <RuledPayments />;

  return <PlainPayments declared={declared} actions={actions} />;
}

function PlainPayments({
  declared,
  actions,
}: {
  declared: boolean;
  actions: boolean;
}) {
  const table = useTable({
    features,
    columns: declared ? filteredColumns : columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
  });

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "email", placeholder: "Filter emails..." }}
        actions={actions ? <Button size="sm">Add payment</Button> : undefined}
      />
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Toolbar",
  component: Payments,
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

// Once typing pauses, a screen reader hears the result count from the toolbar's status.
export const Default: Story = {};

export const DeclaredFilter: Story = { args: { declared: true } };

export const WithActions: Story = { args: { declared: true, actions: true } };

export const WithFilterMenu: Story = { args: { rules: true } };
