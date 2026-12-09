import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableRangeFilter,
  numberRangeFilter,
  rangeFilterFeatures,
} from "@/components/ui/cilo/data-table/data-table-range-filter";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Payment {
  id: string;
  email: string;
  amount: number;
}

const PAYMENTS: Payment[] = [
  { id: "m5gr84i9", email: "ken99@example.com", amount: 316 },
  { id: "3u1reuv4", email: "abe45@example.com", amount: 242 },
  { id: "derv1ws0", email: "monserrat44@example.com", amount: 837 },
  { id: "5kma53ae", email: "silas22@example.com", amount: 874 },
  { id: "bhqecj4p", email: "carmella@example.com", amount: 721 },
  { id: "p0r8wq2n", email: "dana.k@example.com", amount: 58 },
  { id: "t7v3kq1s", email: "oliver.m@example.com", amount: 129 },
  { id: "x2c9lm4d", email: "ruth.b@example.com", amount: 495 },
];

const USD = {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
} as const;

// The filter brings its own meta, merged by hand so the column keeps its alignment.
const amountFilter = numberRangeFilter({
  label: "Amount",
  step: 10,
  format: USD,
  locale: "en-US",
});

const features = tableFeatures({ ...dataTableMeta, ...rangeFilterFeatures });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => new Intl.NumberFormat("en-US", USD).format(info.getValue()),
    filterFn: amountFilter.filterFn,
    meta: { ...amountFilter.meta, align: "end" },
  }),
]);

function Payments({ data }: { data: Payment[] }) {
  const table = useTable({ features, columns, data });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <DataTableRangeFilter
          column={table.getColumn("amount")}
          title="Amount"
          step={10}
          format={USD}
          locale="en-US"
        />
      </div>
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Range Filter",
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
