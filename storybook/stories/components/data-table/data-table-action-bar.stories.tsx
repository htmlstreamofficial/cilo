import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  filterFn_includesString,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableActionBar,
  DataTableActionBarAction,
  actionBarFeatures,
} from "@/components/ui/cilo/data-table/data-table-action-bar";
import {
  groupedCell,
  groupingFeatures,
} from "@/components/ui/cilo/data-table/data-table-grouping";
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

const STATUSES = ["success", "processing", "failed"];

// Thirty payments, so the bar has a page to stay at the bottom of.
const PAYMENTS: Payment[] = Array.from({ length: 30 }, (_, index) => ({
  id: `pay-${index + 1}`,
  email: `customer${index + 1}@example.com`,
  status: STATUSES[index % STATUSES.length]!,
  amount: 120 + ((index * 137) % 880),
}));

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...selectionFeatures,
  ...actionBarFeatures,
  ...groupingFeatures,
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  createSelectColumn<typeof features, Payment>({
    getRowLabel: (row) =>
      row.getIsGrouped()
        ? `Select ${row.getValue("status")} payments`
        : `Select ${row.original.email}`,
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
    cell: groupedCell(),
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    enableGrouping: false,
    aggregationFn: "sum",
    meta: { align: "end" },
    cell: (info) => (
      <span className="font-medium">{money.format(info.getValue())}</span>
    ),
    aggregatedCell: (info) => (
      <span className="font-medium">
        {money.format(info.getValue<number>())}
      </span>
    ),
  }),
]);

function Payments({
  rows,
  grouped = false,
  search = false,
}: {
  rows: number;
  grouped?: boolean;
  search?: boolean;
}) {
  const [data, setData] = React.useState(() => PAYMENTS.slice(0, rows));
  const frame = React.useRef<HTMLDivElement>(null);
  const table = useTable({
    features,
    columns,
    data,
    getRowId: (row) => row.id,
    initialState: grouped ? { grouping: ["status"], expanded: true } : {},
  });

  // Deleted rows leave the data and the selection together; the checkbox focus came from
  // may leave with its row, so focus moves to the table first.
  function remove(ids: string[]) {
    frame.current?.focus();
    setData((current) => current.filter((row) => !ids.includes(row.id)));
    table.resetRowSelection(true);
  }

  return (
    <div className="flex w-full flex-col gap-4">
      {search && (
        <Input
          placeholder="Filter emails..."
          aria-label="Filter emails"
          className="max-w-sm"
          value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("email")?.setFilterValue(event.target.value)
          }
        />
      )}
      <DataTable
        ref={frame}
        tabIndex={-1}
        role="region"
        aria-label="Payments"
        table={table}
      />
      <DataTableActionBar table={table}>
        {({ rows: selected, ids }) => (
          <>
            <DataTableActionBarAction
              onClick={() =>
                navigator.clipboard?.writeText(
                  selected.map((row) => row.original.email).join("\n"),
                )
              }
            >
              <IconPlaceholder
                lucide="CopyIcon"
                hugeicons="Copy01Icon"
                phosphor="CopyIcon"
                tabler="IconCopy"
                remixicon="RiFileCopyLine"
                data-icon="inline-start"
              />
              Copy emails
            </DataTableActionBarAction>
            <DataTableActionBarAction
              variant="destructive"
              onClick={() => remove(ids)}
            >
              <IconPlaceholder
                lucide="Trash2Icon"
                hugeicons="Delete02Icon"
                phosphor="TrashIcon"
                tabler="IconTrash"
                remixicon="RiDeleteBinLine"
                data-icon="inline-start"
              />
              Delete
            </DataTableActionBarAction>
          </>
        )}
      </DataTableActionBar>
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Action Bar",
  component: Payments,
  args: { rows: 6 },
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

// Select a row: the bar appears under the table with the count, Clear and the actions;
// Tab enters it once, on the control last used there, and the arrow keys move inside it.
export const Default: Story = {};

// A table taller than the viewport: the bar stays at its bottom while the table is in view.
export const LongTable: Story = { args: { rows: 30 } };

// Select rows, then filter them out: the count and the actions keep only the rows the
// filter shows, as the "n of m row(s) selected" footer counts them.
export const Filtered: Story = { args: { search: true } };

// Grouped by status: a group's checkbox selects its payments, and the bar counts and acts
// on those payments, never on the group's own row.
export const Grouped: Story = { args: { grouped: true } };

// A page read right to left: ArrowLeft moves to the next control, toward the bar's end.
export const RightToLeft: Story = {
  decorators: [
    (Story) => (
      <div dir="rtl">
        <Story />
      </div>
    ),
  ],
};
