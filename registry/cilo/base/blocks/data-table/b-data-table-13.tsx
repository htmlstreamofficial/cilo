"use client";

import * as React from "react";
import {
  columnVisibilityFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
  type ColumnVisibilityState,
  type SortingState,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import {
  dataTableMeta,
  getColumnLabel,
} from "@/components/ui/cilo/data-table/data-table-types";

type Payment = {
  id: string;
  email: string;
  amount: number;
};

const PAYMENTS: Payment[] = [
  { id: "m5gr84i9", email: "ken99@example.com", amount: 316 },
  { id: "3u1reuv4", email: "abe45@example.com", amount: 242 },
  { id: "derv1ws0", email: "monserrat44@example.com", amount: 837 },
  { id: "5kma53ae", email: "silas22@example.com", amount: 874 },
];

const features = tableFeatures({
  ...dataTableMeta,
  ...sortingFeatures,
  columnVisibilityFeature,
});

const columnHelper = createColumnHelper<typeof features, Payment>();

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// The guide's reusable column header is the component's: a menu to sort either way or hide the
// column. The sorted column's th states its order (aria-sort, set by DataTable).
const columns = columnHelper.columns([
  // Email identifies each row, so it is never offered for hiding.
  columnHelper.accessor("email", {
    meta: { label: "Email" },
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    enableHiding: false,
  }),
  columnHelper.accessor("amount", {
    meta: { label: "Amount" },
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    cell: ({ row }) => money.format(row.original.amount),
  }),
]);

function ColumnHeaderTable() {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({});
  const rootRef = React.useRef<HTMLDivElement>(null);

  const table = useTable({
    features,
    data: PAYMENTS,
    columns,
    state: { sorting, columnVisibility },
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
  });
  const hidden = table.getAllLeafColumns().filter((c) => !c.getIsVisible());

  // Show takes itself away with the hidden columns: focus moves to the first one's header.
  const show = () => {
    const [first] = hidden;
    table.resetColumnVisibility();
    if (!first) return;
    const label = getColumnLabel(first);
    requestAnimationFrame(() =>
      rootRef.current
        ?.querySelector<HTMLElement>(`th[aria-label="${label}"] button`)
        ?.focus(),
    );
  };

  return (
    <div className="flex w-full flex-col gap-2">
      {hidden.length > 0 && (
        <Button variant="ghost" size="sm" className="self-end" onClick={show}>
          <IconPlaceholder
            lucide="EyeIcon"
            hugeicons="ViewIcon"
            phosphor="EyeIcon"
            tabler="IconEye"
            remixicon="RiEyeLine"
            data-icon="inline-start"
          />
          Show {hidden.map((c) => getColumnLabel(c)).join(", ")}
        </Button>
      )}
      <DataTable
        ref={rootRef}
        table={table}
        tableProps={{ "aria-label": "Payments" }}
      />
    </div>
  );
}

export { ColumnHeaderTable };
