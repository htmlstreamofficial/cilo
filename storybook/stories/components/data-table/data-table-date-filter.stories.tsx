import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableDateFilter,
  dateFilterFeatures,
  dateRangeFilter,
} from "@/components/ui/cilo/data-table/data-table-date-filter";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Invoice {
  id: string;
  customer: string;
  due: string;
  amount: number;
}

// Due dates spread over this month and the next, so the calendar opens on rows to filter.
const NOW = new Date();

function due(day: number, months = 0) {
  const date = new Date(NOW.getFullYear(), NOW.getMonth() + months, day);
  const month = String(date.getMonth() + 1).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${String(date.getDate()).padStart(2, "0")}`;
}

const INVOICES: Invoice[] = [
  { id: "INV-1042", customer: "Harbor Supply", due: due(2), amount: 1280 },
  { id: "INV-1043", customer: "Northwind Labs", due: due(6), amount: 640 },
  { id: "INV-1044", customer: "Pine & Oak", due: due(9), amount: 2150 },
  { id: "INV-1045", customer: "Lumen Studio", due: due(13), amount: 415 },
  { id: "INV-1046", customer: "Atlas Freight", due: due(17), amount: 3900 },
  { id: "INV-1047", customer: "Copperline", due: due(21), amount: 760 },
  { id: "INV-1048", customer: "Fieldstone", due: due(26), amount: 1825 },
  { id: "INV-1049", customer: "Bright Harbor", due: due(3, 1), amount: 990 },
  { id: "INV-1050", customer: "Kestrel Works", due: due(12, 1), amount: 2470 },
];

const DAY = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });
const MONEY = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta, ...dateFilterFeatures });
const columnHelper = createColumnHelper<typeof features, Invoice>();
const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Invoice" }),
  columnHelper.accessor("customer", { header: "Customer" }),
  columnHelper.accessor("due", {
    header: "Due",
    cell: (info) => DAY.format(new Date(`${info.getValue()}T00:00`)),
    ...dateRangeFilter({ label: "Due" }),
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => MONEY.format(info.getValue()),
    meta: { align: "end" },
  }),
]);

function Invoices({ data }: { data: Invoice[] }) {
  const table = useTable({ features, columns, data });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <DataTableDateFilter column={table.getColumn("due")} />
      </div>
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Invoices> = {
  title: "Components/Data Table/Date Filter",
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
