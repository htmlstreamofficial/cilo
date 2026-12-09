"use client";

import * as React from "react";
import {
  createColumnHelper,
  filterFn_includesString,
  functionalUpdate,
  tableFeatures,
  useTable,
  type ColumnFiltersState,
  type PaginationState,
  type SortingState,
  type Updater,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableHeader,
} from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  manualSortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import {
  DataTableEmptyState,
  DataTableNoResults,
} from "@/components/ui/cilo/data-table/data-table-empty";
import {
  DataTablePagination,
  manualPaginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";
import { DataTableSkeleton } from "@/components/ui/cilo/data-table/data-table-skeleton";
import {
  DataTableToolbar,
  manualFilteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

export type Customer = {
  id: string;
  name: string;
  email: string;
  orders: number;
  spent: number;
};

export type CustomerQuery = {
  pageIndex: number;
  pageSize: number;
  sorting: SortingState;
  search: string;
};

export type CustomerPage = { rows: Customer[]; total: number };

const CUSTOMERS: Customer[] = [
  {
    id: "cus_01",
    name: "Olivia Martin",
    email: "olivia.martin@example.com",
    orders: 14,
    spent: 1999,
  },
  {
    id: "cus_02",
    name: "Jackson Lee",
    email: "jackson.lee@example.com",
    orders: 3,
    spent: 239,
  },
  {
    id: "cus_03",
    name: "Isabella Nguyen",
    email: "isabella.nguyen@example.com",
    orders: 9,
    spent: 1120,
  },
  {
    id: "cus_04",
    name: "William Kim",
    email: "william.kim@example.com",
    orders: 1,
    spent: 99,
  },
  {
    id: "cus_05",
    name: "Sofia Davis",
    email: "sofia.davis@example.com",
    orders: 22,
    spent: 3480,
  },
  {
    id: "cus_06",
    name: "Liam Johnson",
    email: "liam.johnson@example.com",
    orders: 6,
    spent: 645,
  },
  {
    id: "cus_07",
    name: "Emma Brown",
    email: "emma.brown@example.com",
    orders: 11,
    spent: 1532,
  },
  {
    id: "cus_08",
    name: "Noah Wilson",
    email: "noah.wilson@example.com",
    orders: 2,
    spent: 180,
  },
  {
    id: "cus_09",
    name: "Ava Garcia",
    email: "ava.garcia@example.com",
    orders: 17,
    spent: 2275,
  },
  {
    id: "cus_10",
    name: "Lucas Rossi",
    email: "lucas.rossi@example.com",
    orders: 5,
    spent: 410,
  },
  {
    id: "cus_11",
    name: "Mia Chen",
    email: "mia.chen@example.com",
    orders: 8,
    spent: 960,
  },
  {
    id: "cus_12",
    name: "Ethan Patel",
    email: "ethan.patel@example.com",
    orders: 4,
    spent: 352,
  },
  {
    id: "cus_13",
    name: "Harper Lopez",
    email: "harper.lopez@example.com",
    orders: 13,
    spent: 1690,
  },
  {
    id: "cus_14",
    name: "James Clark",
    email: "james.clark@example.com",
    orders: 7,
    spent: 812,
  },
  {
    id: "cus_15",
    name: "Amelia Walker",
    email: "amelia.walker@example.com",
    orders: 19,
    spent: 2604,
  },
  {
    id: "cus_16",
    name: "Benjamin Hall",
    email: "benjamin.hall@example.com",
    orders: 2,
    spent: 265,
  },
  {
    id: "cus_17",
    name: "Charlotte Young",
    email: "charlotte.young@example.com",
    orders: 10,
    spent: 1245,
  },
  {
    id: "cus_18",
    name: "Henry Allen",
    email: "henry.allen@example.com",
    orders: 6,
    spent: 538,
  },
  {
    id: "cus_19",
    name: "Evelyn Scott",
    email: "evelyn.scott@example.com",
    orders: 15,
    spent: 1870,
  },
  {
    id: "cus_20",
    name: "Oliver Green",
    email: "oliver.green@example.com",
    orders: 3,
    spent: 327,
  },
];

// A loading or failed render hands the table this one array, never a fresh [].
const NO_ROWS: Customer[] = [];
const PAGE_SIZES = [10, 20];
const SEARCH_DELAY = 300;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

// A stand-in for the customers API; a real app passes its own fetch.
function fetchCustomers(query: CustomerQuery): Promise<CustomerPage> {
  const text = query.search.trim().toLowerCase();
  const matches = CUSTOMERS.filter(
    (customer) =>
      customer.name.toLowerCase().includes(text) ||
      customer.email.toLowerCase().includes(text),
  );
  const [sort] = query.sorting;
  if (sort) {
    const key = sort.id as keyof Customer;
    matches.sort((a, b) => {
      const x = a[key];
      const y = b[key];
      const order =
        typeof x === "number" && typeof y === "number"
          ? x - y
          : String(x).localeCompare(String(y));

      return sort.desc ? -order : order;
    });
  }
  const start = query.pageIndex * query.pageSize;
  const page = {
    rows: matches.slice(start, start + query.pageSize),
    total: matches.length,
  };

  // The fixed wait is only there so the skeleton can be seen.
  return new Promise((resolve) => setTimeout(() => resolve(page), 500));
}

const features = tableFeatures({
  ...dataTableMeta,
  ...manualSortingFeatures,
  ...manualPaginationFeatures,
  ...manualFilteringFeatures,
});

const columnHelper = createColumnHelper<typeof features, Customer>();

// The server matches the search against name or email; the filter sits on name.
const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    meta: { label: "Customer" },
    // Named, not "auto": on a page still loading, "auto" picks the unregistered weakEquals.
    filterFn: filterFn_includesString,
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Customer" />
    ),
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
  }),
  columnHelper.accessor("email", {
    meta: { label: "Email" },
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Email" />
    ),
    cell: (info) => (
      <span className="text-muted-foreground">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("orders", {
    meta: { label: "Orders", align: "end" },
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Orders" />
    ),
    cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
  }),
  columnHelper.accessor("spent", {
    meta: { label: "Total spent", align: "end" },
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Total spent" />
    ),
    cell: (info) => (
      <span className="tabular-nums">{money.format(info.getValue())}</span>
    ),
  }),
]);

type Result = { tag: string } & ({ rows: Customer[] } | { error: true });

export function ServerCustomersTable({
  fetchPage = fetchCustomers,
}: {
  // Pass a stable function: a new one refetches the current page.
  fetchPage?: (
    query: CustomerQuery,
    signal: AbortSignal,
  ) => Promise<CustomerPage>;
}) {
  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: 0,
    pageSize: PAGE_SIZES[0]!,
  });
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    [],
  );
  const [result, setResult] = React.useState<Result | null>(null);
  const [total, setTotal] = React.useState(0);
  const [attempt, setAttempt] = React.useState(0);
  const searchedRef = React.useRef("");
  const wrapperRef = React.useRef<HTMLDivElement>(null);

  const search =
    (columnFilters.find((filter) => filter.id === "name")?.value as
      string | undefined) ?? "";
  const { pageIndex, pageSize } = pagination;
  // Retry of the same query is a new request, so the attempt is part of the tag.
  const tag = JSON.stringify([pageIndex, pageSize, sorting, search, attempt]);
  const current = result?.tag === tag ? result : null;
  const loading = current === null;
  // A failed load has no count to read out either, so the result status waits for rows.
  const pending = loading || "error" in current;

  React.useEffect(() => {
    const [index, size, order, text] = JSON.parse(tag) as [
      number,
      number,
      SortingState,
      string,
    ];
    const controller = new AbortController();
    const { signal } = controller;
    // Typing waits for a pause; paging, sorting and Retry fetch at once.
    const delay = text === searchedRef.current ? 0 : SEARCH_DELAY;
    const timer = setTimeout(() => {
      searchedRef.current = text;
      fetchPage(
        { pageIndex: index, pageSize: size, sorting: order, search: text },
        signal,
      ).then(
        (page) => {
          if (signal.aborted) return;
          setResult({ tag, rows: page.rows });
          setTotal(page.total);
        },
        () => {
          if (!signal.aborted) setResult({ tag, error: true });
        },
      );
    }, delay);

    // A newer query cancels the pending wait and drops this answer when it lands.
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [tag, fetchPage]);

  // Under manualPagination TanStack never resets the page, so a new sort or search does.
  function changeSorting(updater: Updater<SortingState>) {
    setSorting((previous) => functionalUpdate(updater, previous));
    setPagination((previous) => ({ ...previous, pageIndex: 0 }));
  }

  function changeFilters(updater: Updater<ColumnFiltersState>) {
    setColumnFilters((previous) => functionalUpdate(updater, previous));
    setPagination((previous) => ({ ...previous, pageIndex: 0 }));
  }

  const table = useTable({
    features,
    columns,
    data: current && "rows" in current ? current.rows : NO_ROWS,
    getRowId: (row) => row.id,
    manualPagination: true,
    manualSorting: true,
    manualFiltering: true,
    rowCount: total,
    state: { pagination, sorting, columnFilters },
    onPaginationChange: setPagination,
    onSortingChange: changeSorting,
    onColumnFiltersChange: changeFilters,
  });

  function focusSearch() {
    wrapperRef.current?.querySelector("input")?.focus();
  }

  // The Retry button leaves with the error, so focus goes to the search box.
  function retry() {
    setAttempt((previous) => previous + 1);
    focusSearch();
  }

  const empty =
    current && "error" in current ? (
      <DataTableEmptyState role="alert" title="Couldn't load customers.">
        <Button variant="outline" size="sm" onClick={retry}>
          Retry
        </Button>
      </DataTableEmptyState>
    ) : search ? (
      <DataTableNoResults
        table={table}
        title={`No customers match "${search}"`}
        description="Try another name or email."
      />
    ) : (
      "No customers yet."
    );

  return (
    <div ref={wrapperRef} className="flex w-full flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "name", placeholder: "Search customers..." }}
        loading={pending}
      />
      <DataTable table={table} empty={empty}>
        <DataTableHeader />
        {loading ? <DataTableSkeleton rows={pageSize} /> : <DataTableBody />}
      </DataTable>
      <DataTablePagination table={table} pageSizes={PAGE_SIZES} />
    </div>
  );
}
