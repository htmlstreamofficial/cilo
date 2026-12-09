import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  cellSpanningFeature,
  columnPinningFeature,
  columnSizingFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createExpandedRowModel,
  createSortedRowModel,
  metaHelper,
  rowExpandingFeature,
  rowPinningFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
  type Row,
} from "@tanstack/react-table";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DataTable,
  DataTableBody,
  DataTableHead,
  DataTableHeader,
  DataTablePinnedRows,
  DataTableRow,
} from "@/components/ui/cilo/data-table/data-table";
import { DataTableExpandButton } from "@/components/ui/cilo/data-table/data-table-expand-column";
import { DataTableRowPinButton } from "@/components/ui/cilo/data-table/data-table-row-pinning";
import { Table } from "@/components/ui/table";
import { cn } from "@/lib/utils";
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

const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
});
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("amount", {
    header: "Amount",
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

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Core",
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

export const Empty: Story = { args: { data: [] } };

// Every feature the core reads on its own: selection, sorting, sizing, a pinned column, rows
// pinned top and bottom, rows that expand into a detail row, meta alignment and a sticky header.
const everything = tableFeatures({
  ...dataTableMeta,
  rowSortingFeature,
  rowSelectionFeature,
  rowExpandingFeature,
  columnVisibilityFeature,
  columnPinningFeature,
  columnSizingFeature,
  rowPinningFeature,
  sortedRowModel: createSortedRowModel(),
  expandedRowModel: createExpandedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
});
const helper = createColumnHelper<typeof everything, Payment>();
const everyColumn = helper.columns([
  helper.display({
    id: "select",
    size: 40,
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllRowsSelected()}
        indeterminate={
          table.getIsSomeRowsSelected() && !table.getIsAllRowsSelected()
        }
        onCheckedChange={(checked) => table.toggleAllRowsSelected(checked)}
        onClick={(event) => event.stopPropagation()}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(checked) => row.toggleSelected(checked)}
        onClick={(event) => event.stopPropagation()}
        aria-label="Select row"
      />
    ),
  }),
  // A row click opens the detail row too, as a pointer shortcut for this button.
  helper.display({
    id: "expand",
    size: 48,
    header: () => <span className="sr-only">Details</span>,
    cell: ({ row }) => (
      <DataTableExpandButton row={row} label={row.original.email} />
    ),
  }),
  helper.accessor("email", {
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting()}>
        Email
      </Button>
    ),
    size: 260,
    meta: { label: "Email" },
  }),
  helper.accessor("status", {
    header: "Status",
    size: 140,
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  helper.accessor("amount", {
    header: "Amount",
    size: 120,
    meta: { align: "end" },
    cell: (info) => (
      <span className="font-medium tabular-nums">
        {money.format(info.getValue())}
      </span>
    ),
  }),
]);

const MANY = Array.from({ length: 4 }, (_, round) =>
  PAYMENTS.map((payment) => ({ ...payment, id: `${payment.id}-${round}` })),
).flat();

// A row of the story's own, its data attribute written in JSX on the core's row.
function StatusRow({
  row,
  ...props
}: React.ComponentProps<typeof DataTableRow>) {
  return (
    <DataTableRow
      row={row}
      data-status={(row.original as Payment).status}
      {...props}
    />
  );
}

function Everything({ data }: { data: Payment[] }) {
  const table = useTable({
    features: everything,
    columns: everyColumn,
    data,
    getRowId: (row) => row.id,
    getRowCanExpand: () => true,
    initialState: {
      sorting: [{ id: "amount", desc: true }],
      columnPinning: { start: ["select"], end: [] },
      rowPinning: { top: ["bhqecj4p-0"], bottom: ["3u1reuv4-0"] },
      // Its detail row sticks with it, opaque; the pinned cell keeps the row's expanded tint.
      expanded: { "bhqecj4p-0": true },
    },
  });

  return (
    <DataTable
      table={table}
      stickyHeader
      className="max-h-80"
      rowComponent={StatusRow}
      onRowClick={(row) => row.toggleExpanded()}
      renderSubRow={(row) => (
        <p className="text-muted-foreground">
          Payment {row.original.id} from {row.original.email}.
        </p>
      )}
    />
  );
}

export const AllFeatures: StoryObj<typeof Everything> = {
  render: () => <Everything data={MANY} />,
};

// Payments by status: equal statuses next to each other merge into one cell, and the total
// row's label spans the status and email columns.
const spanning = tableFeatures({
  cellSpanningFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric },
});
const spanHelper = createColumnHelper<typeof spanning, Payment>();
const spanColumns = spanHelper.columns([
  spanHelper.accessor("status", {
    header: "Status",
    spanRows: true,
    spanColumns: ({ row }) => (row.original.id === "total" ? 2 : 1),
  }),
  spanHelper.accessor("email", { header: "Email" }),
  spanHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => money.format(info.getValue()),
  }),
]);

const TOTAL: Payment = {
  id: "total",
  email: "",
  status: "Total",
  amount: PAYMENTS.reduce((sum, payment) => sum + payment.amount, 0),
};

function SpannedPayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: spanning,
    columns: spanColumns,
    data,
    getRowId: (row) => row.id,
  });

  return <DataTable table={table} />;
}

const BY_STATUS = [
  ...[...PAYMENTS].sort((a, b) => a.status.localeCompare(b.status)),
  TOTAL,
];

export const CellSpanning: StoryObj<typeof SpannedPayments> = {
  render: () => <SpannedPayments data={BY_STATUS} />,
};

// A body given the rows in an order of the owner's, the table's reversed: its runs hold only
// in its own order, so each cell is drawn one row high, the total's label still across two.
function ReversedPayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: spanning,
    columns: spanColumns,
    data,
    getRowId: (row) => row.id,
  });
  const rows: Row<typeof spanning, Payment>[] = [
    ...table.getRowModel().rows,
  ].reverse();

  return (
    <DataTable table={table}>
      <DataTableHeader />
      <DataTableBody rows={rows} />
    </DataTable>
  );
}

export const CellSpanningInOwnOrder: StoryObj<typeof ReversedPayments> = {
  render: () => <ReversedPayments data={BY_STATUS} />,
};

// A body given the centre rows, the pinned ones drawn beside it as a virtual body does. With
// every row pinned the centre body stays empty, without the "No results." row.
const pinning = tableFeatures({ rowPinningFeature });
const pinHelper = createColumnHelper<typeof pinning, Payment>();
const pinColumns = pinHelper.columns([
  pinHelper.accessor("email", { header: "Email" }),
  pinHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => money.format(info.getValue()),
  }),
  pinHelper.display({
    id: "pin",
    header: () => <span className="sr-only">Pin</span>,
    // The part's button: its row remounts in another body, and focus follows it there.
    cell: ({ row }) => (
      <DataTableRowPinButton row={row} label={row.original.email} />
    ),
  }),
]);

function PinnedPayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: pinning,
    columns: pinColumns,
    data,
    getRowId: (row) => row.id,
    initialState: {
      rowPinning: {
        top: data.slice(0, -1).map((payment) => payment.id),
        bottom: data.slice(-1).map((payment) => payment.id),
      },
    },
  });

  return (
    <DataTable table={table}>
      <DataTableHeader />
      <DataTablePinnedRows position="top" />
      <DataTableBody rows={table.getCenterRows()} />
      <DataTablePinnedRows position="bottom" />
    </DataTable>
  );
}

export const EveryRowPinned: StoryObj<typeof PinnedPayments> = {
  render: () => <PinnedPayments data={PAYMENTS.slice(0, 3)} />,
};

// The owner's classes as literal JSX: a head width, a minimum table width; the email column
// heads its rows, the amount column totals the payments in the stock TableFooter.
const partsColumns = columnHelper.columns([
  columnHelper.accessor("email", {
    header: "Email",
    meta: { rowHeader: true },
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
    footer: "Total",
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    cell: (info) => money.format(info.getValue()),
    footer: ({ table }) =>
      money.format(
        table
          .getRowModel()
          .rows.reduce((sum, row) => sum + row.original.amount, 0),
      ),
  }),
]);

function NarrowHead({
  header,
  className,
  ...props
}: React.ComponentProps<typeof DataTableHead>) {
  return (
    <DataTableHead
      header={header}
      className={cn(header.column.id === "status" && "w-32", className)}
      {...props}
    />
  );
}

function WideTable({ className, ...props }: React.ComponentProps<"table">) {
  return <Table className={cn("min-w-lg", className)} {...props} />;
}

function PaymentParts({ data }: { data: Payment[] }) {
  const table = useTable({
    features,
    columns: partsColumns,
    data,
    getRowId: (row) => row.id,
  });

  return (
    <div className="rounded-xl border p-4">
      <DataTable
        table={table}
        frame={false}
        scrollLabel="Payments"
        headerComponent={NarrowHead}
        tableComponent={WideTable}
      />
    </div>
  );
}

export const RowHeadersAndFooter: StoryObj<typeof PaymentParts> = {
  render: () => <PaymentParts data={PAYMENTS} />,
};

// Sized columns under a group header: each keeps its own width, not an even share of the group's.
const groupedSizes = tableFeatures({ columnSizingFeature });
const groupHelper = createColumnHelper<typeof groupedSizes, Payment>();
const groupedColumns = groupHelper.columns([
  groupHelper.group({
    id: "payment",
    header: "Payment",
    columns: groupHelper.columns([
      groupHelper.accessor("status", {
        header: "Status",
        size: 120,
        cell: (info) => <span className="capitalize">{info.getValue()}</span>,
      }),
      groupHelper.accessor("email", { header: "Email", size: 280 }),
    ]),
  }),
  groupHelper.accessor("amount", {
    header: "Amount",
    size: 120,
    cell: (info) => money.format(info.getValue()),
  }),
]);

function GroupedPayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: groupedSizes,
    columns: groupedColumns,
    data,
  });

  return <DataTable table={table} />;
}

export const SizedColumnGroups: StoryObj<typeof GroupedPayments> = {
  render: () => <GroupedPayments data={PAYMENTS} />,
};

// Column groups over pinned columns: Customer, pinned behind the reference, sticks over its own
// columns; Charge, split by the pinned amount, sticks only where it heads the amount.
const groupPinning = tableFeatures({
  columnSizingFeature,
  columnPinningFeature,
  columnVisibilityFeature,
});
const groupPinHelper = createColumnHelper<typeof groupPinning, Payment>();
const pinnedGroupColumns = groupPinHelper.columns([
  groupPinHelper.accessor("id", { header: "Reference", size: 120 }),
  groupPinHelper.group({
    id: "customer",
    header: "Customer",
    columns: groupPinHelper.columns([
      groupPinHelper.accessor("email", { header: "Email", size: 220 }),
      groupPinHelper.accessor("status", {
        header: "Status",
        size: 120,
        cell: (info) => <span className="capitalize">{info.getValue()}</span>,
      }),
    ]),
  }),
  groupPinHelper.group({
    id: "charge",
    header: "Charge",
    columns: groupPinHelper.columns([
      groupPinHelper.display({
        id: "fee",
        header: "Fee",
        size: 120,
        cell: ({ row }) => money.format(row.original.amount * 0.03),
      }),
      groupPinHelper.accessor("amount", {
        header: "Amount",
        size: 120,
        cell: (info) => money.format(info.getValue()),
      }),
    ]),
  }),
  groupPinHelper.display({
    id: "note",
    header: "Note",
    size: 260,
    cell: ({ row }) => `Paid by ${row.original.email}`,
  }),
]);

function PinnedGroupPayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: groupPinning,
    columns: pinnedGroupColumns,
    data,
    initialState: {
      columnPinning: { start: ["id", "email", "status"], end: ["amount"] },
    },
  });

  return <DataTable table={table} scrollLabel="Payments" />;
}

export const PinnedColumnGroups: StoryObj<typeof PinnedGroupPayments> = {
  render: () => <PinnedGroupPayments data={PAYMENTS} />,
};

// A drag library of the owner's that moves only the dragged row: marked data-dragging and
// shifted down by its own class, it passes over the next rows and their pinned Email cells.
const lifting = tableFeatures({ columnSizingFeature, columnPinningFeature });
const liftHelper = createColumnHelper<typeof lifting, Payment>();
const liftColumns = liftHelper.columns([
  liftHelper.accessor("email", { header: "Email", size: 220 }),
  liftHelper.accessor("status", {
    header: "Status",
    size: 140,
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  liftHelper.accessor("amount", {
    header: "Amount",
    size: 120,
    cell: (info) => money.format(info.getValue()),
  }),
]);

function LiftedRow({
  row,
  className,
  ...props
}: React.ComponentProps<typeof DataTableRow>) {
  const lifted = row.id === "3u1reuv4";

  return (
    <DataTableRow
      row={row}
      {...props}
      data-dragging={lifted || undefined}
      className={cn(lifted && "translate-y-12", className)}
    />
  );
}

function LiftedPayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: lifting,
    columns: liftColumns,
    data,
    getRowId: (row) => row.id,
    initialState: { columnPinning: { start: ["email"], end: [] } },
  });

  return <DataTable table={table} rowComponent={LiftedRow} />;
}

export const DraggedRowOverPinnedColumn: StoryObj<typeof LiftedPayments> = {
  render: () => <LiftedPayments data={PAYMENTS} />,
};

// A rule after every column but the last; the pinned Email column's sticks with it while the
// narrow table scrolls, in either direction.
function RuledPayments({ data }: { data: Payment[] }) {
  const table = useTable({
    features: lifting,
    columns: liftColumns,
    data,
    getRowId: (row) => row.id,
    initialState: { columnPinning: { start: ["email"], end: [] } },
  });

  return <DataTable table={table} columnLines scrollLabel="Payments" />;
}

export const ColumnLines: StoryObj<typeof RuledPayments> = {
  render: () => (
    <div className="max-w-sm">
      <RuledPayments data={PAYMENTS} />
    </div>
  ),
};

export const ColumnLinesRightToLeft: StoryObj<typeof RuledPayments> = {
  render: () => (
    <div dir="rtl" className="max-w-sm">
      <RuledPayments data={PAYMENTS} />
    </div>
  ),
};

// The owner's state reaches the amounts only through the table's meta (shadcn's updateData
// pattern): heads, cells and the footer subscribe to it, so they follow it when memoised too.
const converting = tableFeatures({
  tableMeta: metaHelper<{ currency: "USD" | "EUR"; rate: number }>(),
});
const convertHelper = createColumnHelper<typeof converting, Payment>();
const convertColumns = convertHelper.columns([
  convertHelper.accessor("email", { header: "Email" }),
  convertHelper.accessor("amount", {
    header: ({ table }) => `Amount (${table.options.meta?.currency})`,
    cell: ({ getValue, table }) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: table.options.meta?.currency ?? "USD",
      }).format(getValue() * (table.options.meta?.rate ?? 1)),
    footer: ({ table }) => `Rate ${table.options.meta?.rate}`,
  }),
]);

function ConvertedPayments({ data }: { data: Payment[] }) {
  const [euros, setEuros] = useState(false);
  const table = useTable({
    features: converting,
    columns: convertColumns,
    data,
    meta: euros
      ? { currency: "EUR", rate: 0.92 }
      : { currency: "USD", rate: 1 },
  });

  return (
    <div className="flex flex-col gap-4">
      <Button
        variant="outline"
        className="self-start"
        onClick={() => setEuros(!euros)}
      >
        {euros ? "Show in dollars" : "Show in euros"}
      </Button>
      <DataTable table={table} />
    </div>
  );
}

export const OwnerMeta: StoryObj<typeof ConvertedPayments> = {
  render: () => <ConvertedPayments data={PAYMENTS} />,
};
