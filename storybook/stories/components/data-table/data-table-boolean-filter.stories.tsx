import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  booleanFilter,
  booleanFilterFeatures,
  DataTableBooleanFilter,
} from "@/components/ui/cilo/data-table/data-table-boolean-filter";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Invoice {
  id: string;
  customer: string;
  amount: number;
  paid: boolean;
  recurring: boolean;
}

const INVOICES: Invoice[] = [
  {
    id: "INV-1042",
    customer: "Harbor Supply",
    amount: 1250,
    paid: true,
    recurring: true,
  },
  {
    id: "INV-1043",
    customer: "Northwind Clinic",
    amount: 480,
    paid: false,
    recurring: false,
  },
  {
    id: "INV-1044",
    customer: "Juniper Studio",
    amount: 3120,
    paid: true,
    recurring: false,
  },
  {
    id: "INV-1045",
    customer: "Fieldstone Farms",
    amount: 760,
    paid: false,
    recurring: true,
  },
  {
    id: "INV-1046",
    customer: "Copperline Labs",
    amount: 2040,
    paid: true,
    recurring: true,
  },
  {
    id: "INV-1047",
    customer: "Meadow Bakery",
    amount: 215,
    paid: true,
    recurring: false,
  },
  {
    id: "INV-1048",
    customer: "Ridgeway Transit",
    amount: 5400,
    paid: false,
    recurring: true,
  },
];

const AMOUNT = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta, ...booleanFilterFeatures });
const columnHelper = createColumnHelper<typeof features, Invoice>();
const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Invoice" }),
  columnHelper.accessor("customer", { header: "Customer" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => AMOUNT.format(info.getValue()),
    meta: { align: "end" },
  }),
  columnHelper.accessor("paid", {
    header: "Status",
    cell: (info) => (info.getValue() ? "Paid" : "Open"),
    ...booleanFilter({
      label: "Status",
      trueLabel: "Paid",
      falseLabel: "Open",
    }),
  }),
  columnHelper.accessor("recurring", {
    header: "Recurring",
    cell: (info) => (info.getValue() ? "Yes" : "No"),
    ...booleanFilter({ label: "Recurring" }),
  }),
]);

function Invoices({ data }: { data: Invoice[] }) {
  const table = useTable({ features, columns, data });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4">
        <DataTableBooleanFilter
          column={table.getColumn("paid")}
          title="Status"
          trueLabel="Paid"
          falseLabel="Open"
        />
        <DataTableBooleanFilter
          column={table.getColumn("recurring")}
          title="Recurring"
        />
      </div>
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Invoices> = {
  title: "Components/Data Table/Boolean Filter",
  component: Invoices,
  args: { data: INVOICES },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Invoices>;

export const Default: Story = {};
