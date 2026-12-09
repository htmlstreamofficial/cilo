import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  columnVisibilityFeature,
  createColumnHelper,
  createSortedRowModel,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { DataTableExportButton } from "@/components/ui/cilo/data-table/data-table-export";
import {
  groupedCell,
  groupingFeatures,
} from "@/components/ui/cilo/data-table/data-table-grouping";
import { createSelectColumn } from "@/components/ui/cilo/data-table/data-table-select-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Payment {
  id: string;
  email: string;
  status: string;
  amount: number;
  paid: Date;
}

const PAYMENTS: Payment[] = [
  {
    id: "m5gr84i9",
    email: "ken99@example.com",
    status: "success",
    amount: 316,
    paid: new Date("2026-10-01T09:12:00Z"),
  },
  {
    id: "3u1reuv4",
    email: "abe45@example.com",
    status: "success",
    amount: 242,
    paid: new Date("2026-10-02T14:40:00Z"),
  },
  {
    id: "derv1ws0",
    email: "monserrat44@example.com",
    status: "processing",
    amount: 837,
    paid: new Date("2026-10-03T08:05:00Z"),
  },
  {
    id: "5kma53ae",
    email: "silas22@example.com",
    status: "success",
    amount: 874,
    paid: new Date("2026-10-04T17:30:00Z"),
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    amount: 721,
    paid: new Date("2026-10-05T11:20:00Z"),
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const day = new Intl.DateTimeFormat("en-US", { dateStyle: "medium" });

const features = tableFeatures({
  ...dataTableMeta,
  columnVisibilityFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, datetime: sortFn_datetime },
  rowSelectionFeature,
  ...groupingFeatures,
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  createSelectColumn<typeof features, Payment>({
    getRowLabel: (row) =>
      row.getIsGrouped()
        ? `Select ${row.getValue("status")} payments`
        : `Select ${row.original.id}`,
  }),
  columnHelper.accessor("id", {
    header: "Payment",
    enableGrouping: false,
    cell: groupedCell(),
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: groupedCell((info) => (
      <span className="capitalize">{info.getValue()}</span>
    )),
  }),
  columnHelper.accessor("email", {
    header: "Email",
    enableGrouping: false,
    meta: { label: "Customer email" },
  }),
  columnHelper.accessor("paid", {
    header: "Paid",
    enableGrouping: false,
    cell: (info) => day.format(info.getValue()),
    aggregatedCell: () => null,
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
  onlySelected,
  grouped = false,
}: {
  onlySelected: boolean;
  grouped?: boolean;
}) {
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    initialState: {
      sorting: [{ id: "amount", desc: true }],
      grouping: grouped ? ["status"] : [],
    },
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTableExportButton
        table={table}
        filename="payments"
        onlySelected={onlySelected}
        className="ms-auto"
      >
        {onlySelected ? "Export selected" : "Export"}
      </DataTableExportButton>
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Export",
  component: Payments,
  args: { onlySelected: false },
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

export const OnlySelected: Story = { args: { onlySelected: true } };

// Grouped by status and collapsed: Export still writes every payment, grouped first and
// sorted within; a group's checkbox selects its payments for Export selected.
export const Grouped: Story = { args: { grouped: true } };
