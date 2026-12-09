"use client";

import * as React from "react";
import {
  createColumnHelper,
  functionalUpdate,
  tableFeatures,
  useTable,
  type RowSelectionState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableHead,
} from "@/components/ui/cilo/data-table/data-table";
import {
  DataTablePagination,
  paginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Order = {
  id: string;
  customer: string;
  total: string;
};

// Picked ids, or every order in the result set except the ones unticked.
type Selection =
  | { all: false; ids: ReadonlySet<string> }
  | { all: true; except: ReadonlySet<string> };

const ORDERS: Order[] = [
  { id: "ORD-1001", customer: "Acme", total: "$40.00" },
  { id: "ORD-1002", customer: "Globex", total: "$177.00" },
  { id: "ORD-1003", customer: "Initech", total: "$314.00" },
  { id: "ORD-1004", customer: "Umbrella", total: "$451.00" },
  { id: "ORD-1005", customer: "Hooli", total: "$588.00" },
  { id: "ORD-1006", customer: "Acme", total: "$725.00" },
  { id: "ORD-1007", customer: "Globex", total: "$862.00" },
  { id: "ORD-1008", customer: "Initech", total: "$99.00" },
  { id: "ORD-1009", customer: "Umbrella", total: "$236.00" },
  { id: "ORD-1010", customer: "Hooli", total: "$373.00" },
  { id: "ORD-1011", customer: "Acme", total: "$510.00" },
  { id: "ORD-1012", customer: "Globex", total: "$647.00" },
  { id: "ORD-1013", customer: "Initech", total: "$784.00" },
  { id: "ORD-1014", customer: "Umbrella", total: "$921.00" },
  { id: "ORD-1015", customer: "Hooli", total: "$158.00" },
  { id: "ORD-1016", customer: "Acme", total: "$295.00" },
  { id: "ORD-1017", customer: "Globex", total: "$432.00" },
  { id: "ORD-1018", customer: "Initech", total: "$569.00" },
  { id: "ORD-1019", customer: "Umbrella", total: "$706.00" },
  { id: "ORD-1020", customer: "Hooli", total: "$843.00" },
  { id: "ORD-1021", customer: "Acme", total: "$80.00" },
  { id: "ORD-1022", customer: "Globex", total: "$217.00" },
  { id: "ORD-1023", customer: "Initech", total: "$354.00" },
];
const PAGE_SIZES = [5, 10, 20];
const NONE: Selection = { all: false, ids: new Set() };

function isPicked(selection: Selection, id: string) {
  return selection.all ? !selection.except.has(id) : selection.ids.has(id);
}

function countOf(selection: Selection) {
  return selection.all
    ? ORDERS.length - selection.except.size
    : selection.ids.size;
}

// Ticks or unticks ids within either form, so the whole-set pick survives paging.
function setPicked(selection: Selection, ids: string[], on: boolean) {
  if (selection.all) {
    const except = new Set(selection.except);
    for (const id of ids) {
      if (on) except.delete(id);
      else except.add(id);
    }
    return { all: true, except } as const;
  }
  const picked = new Set(selection.ids);
  for (const id of ids) {
    if (on) picked.add(id);
    else picked.delete(id);
  }
  return { all: false, ids: picked } as const;
}

// The pick as the table's row selection, every order it holds on any page.
function rowSelectionOf(selection: Selection): RowSelectionState {
  const picked = ORDERS.filter((order) => isPicked(selection, order.id));

  return Object.fromEntries(picked.map((order) => [order.id, true]));
}

// A row selection the table asks for, ticked into the pick's own form.
function withRowSelection(selection: Selection, next: RowSelectionState) {
  const ids = ORDERS.map((order) => order.id);
  const ticked = ids.filter((id) => next[id]);
  const unticked = ids.filter((id) => !next[id]);

  return setPicked(setPicked(selection, ticked, true), unticked, false);
}

const features = tableFeatures({
  ...dataTableMeta,
  ...selectionFeatures,
  ...paginationFeatures,
});

const columnHelper = createColumnHelper<typeof features, Order>();

// Built once per table: a new header function would remount the header box.
function orderColumns(headerBoxRef: React.Ref<HTMLElement>) {
  return columnHelper.columns([
    createSelectColumn<typeof features, Order>({
      selectAllLabel: "Select all on this page",
      selectAllRef: headerBoxRef,
      getRowLabel: (row) => `Select ${row.original.id}`,
    }),
    columnHelper.accessor("id", { header: "Order" }),
    columnHelper.accessor("customer", { header: "Customer" }),
    columnHelper.accessor("total", { header: "Total", meta: { align: "end" } }),
  ]);
}

// The select column's head is as narrow as its checkbox.
function OrderHead({
  header,
  className,
  ...props
}: React.ComponentProps<typeof DataTableHead>) {
  return (
    <DataTableHead
      header={header}
      className={cn(header.column.id === "select" && "w-10", className)}
      {...props}
    />
  );
}

// The header box picks this page only and says so; the whole result set is an
// explicit second step, held as the set minus exclusions, not as rows on screen.
function CrossPageSelectionTable() {
  const [selection, setSelection] = React.useState<Selection>(NONE);
  const clearRef = React.useRef<HTMLButtonElement>(null);
  // The columns are built during render, so they hand the header box back by a callback ref.
  const [headerBox, setHeaderBox] = React.useState<HTMLElement | null>(null);
  const [columns] = React.useState(() => orderColumns(setHeaderBox));

  const table = useTable({
    features,
    columns,
    data: ORDERS,
    getRowId: (order) => order.id,
    initialState: { pagination: { pageIndex: 0, pageSize: PAGE_SIZES[0]! } },
    state: { rowSelection: rowSelectionOf(selection) },
    onRowSelectionChange: (updater) =>
      setSelection((current) =>
        withRowSelection(
          current,
          functionalUpdate(updater, rowSelectionOf(current)),
        ),
      ),
  });
  const rows = table.getRowModel().rows;
  const pickedHere = rows.filter((row) => isPicked(selection, row.id)).length;
  const count = countOf(selection);

  // The offer goes once taken; Clear selection is already there to take focus.
  const selectEverything = () => {
    setSelection({ all: true, except: new Set() });
    clearRef.current?.focus();
  };

  // Clear takes its own button away, so focus returns to the header box.
  const clear = () => {
    setSelection(NONE);
    headerBox?.focus();
  };

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex min-h-9 flex-wrap items-center gap-2 text-sm">
        {selection.all ? (
          <p>
            {count === ORDERS.length
              ? "All 23 orders are selected."
              : `${count} of 23 orders are selected.`}
          </p>
        ) : pickedHere === rows.length ? (
          <>
            <p>All {rows.length} on this page are selected.</p>
            <Button variant="outline" size="sm" onClick={selectEverything}>
              Select all 23 orders
            </Button>
          </>
        ) : null}
        {count > 0 && (
          <Button
            ref={clearRef}
            variant="ghost"
            size="sm"
            className="ms-auto"
            onClick={clear}
          >
            Clear selection
          </Button>
        )}
      </div>
      <DataTable
        table={table}
        tableProps={{ "aria-label": "Orders" }}
        headerComponent={OrderHead}
      />
      <DataTablePagination table={table} pageSizes={PAGE_SIZES} />
    </div>
  );
}

export { CrossPageSelectionTable };
