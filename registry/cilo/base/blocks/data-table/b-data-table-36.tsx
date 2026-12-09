"use client";

import {
  columnSizingFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import {
  DataTable,
  DataTableHeader,
} from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import { DataTableVirtualBody } from "@/components/ui/cilo/data-table/data-table-virtual-body";

export type RequestMethod = "GET" | "POST" | "PATCH" | "DELETE";

export interface RequestLogEntry {
  id: string;
  // An ISO timestamp in UTC.
  at: string;
  method: RequestMethod;
  route: string;
  status: number;
  durationMs: number;
}

const COUNT = 10_000;
const START = Date.parse("2026-11-05T09:41:07Z");
const STEP_MS = 7_000;
// A row's height before it is measured; the style sets the real one.
const ROW_HEIGHT = 37;

// Each column repeats over its own prime length, so a combination recurs every 1,001 rows.
const METHODS: RequestMethod[] = [
  "GET",
  "POST",
  "GET",
  "GET",
  "PATCH",
  "GET",
  "DELETE",
];
const ROUTES = [
  "/v1/orders",
  "/v1/payments",
  "/v1/customers/:id",
  "/v1/orders/:id",
  "/v1/invoices",
  "/v1/customers",
  "/v1/orders",
  "/v1/refunds",
  "/v1/webhooks",
  "/v1/orders/:id",
  "/v1/customers/:id",
];
const STATUSES = [
  200, 500, 304, 200, 201, 200, 404, 200, 204, 200, 429, 200, 304,
];
// Each status takes its next duration on every lap of the status pattern.
const DURATIONS: Record<number, number[]> = {
  200: [84, 126, 63, 211, 97],
  201: [148, 173, 131],
  204: [41, 38],
  304: [12, 9, 15],
  404: [23, 19],
  429: [6, 4],
  500: [2310, 1874, 3012],
};

// Volume is the feature, so the rows come from one function of the index, not literal rows.
function requestAt(index: number): RequestLogEntry {
  const status = STATUSES[index % STATUSES.length]!;
  const durations = DURATIONS[status]!;
  const lap = Math.floor(index / STATUSES.length);

  return {
    id: `evt_${String(COUNT - index).padStart(5, "0")}`,
    at: new Date(START - index * STEP_MS).toISOString(),
    method: METHODS[index % METHODS.length]!,
    route: ROUTES[index % ROUTES.length]!,
    status,
    durationMs: durations[lap % durations.length]!,
  };
}

const REQUESTS: RequestLogEntry[] = Array.from({ length: COUNT }, (_, index) =>
  requestAt(index),
);

const count = new Intl.NumberFormat("en-US");

function rowHeight() {
  return ROW_HEIGHT;
}

// Sized columns lay the table out fixed, so widths hold while the drawn window changes.
const features = tableFeatures({
  ...dataTableMeta,
  columnSizingFeature,
});

const columnHelper = createColumnHelper<typeof features, RequestLogEntry>();

const columns = columnHelper.columns([
  columnHelper.accessor("at", {
    meta: { label: "Time" },
    size: 96,
    header: "Time",
    cell: (info) => (
      <time dateTime={info.getValue()} className="tabular-nums">
        {info.getValue().slice(11, 19)}
      </time>
    ),
  }),
  columnHelper.accessor("method", {
    meta: { label: "Method" },
    size: 88,
    header: "Method",
    cell: (info) => <span className="font-mono">{info.getValue()}</span>,
  }),
  columnHelper.accessor("route", {
    meta: { label: "Route" },
    size: 320,
    header: "Route",
    cell: (info) => (
      <span className="block truncate font-mono">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("status", {
    meta: { label: "Status" },
    size: 88,
    header: "Status",
    cell: (info) => (
      <Badge variant={info.getValue() >= 500 ? "destructive" : "outline"}>
        {info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor("durationMs", {
    meta: { label: "Duration", align: "end" },
    size: 104,
    header: "Duration",
    cell: (info) => <span className="tabular-nums">{info.getValue()} ms</span>,
  }),
]);

export function RequestLogTable() {
  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: REQUESTS,
      getRowId: (row) => row.id,
    },
    () => null,
  );

  return (
    // The frame fits the sized table and scrolls it sideways where the page is narrower.
    <DataTable
      table={table}
      className="max-h-96 w-fit max-w-full"
      caption={`${count.format(REQUESTS.length)} requests`}
      scrollLabel="Request log"
      stickyHeader
    >
      <DataTableHeader />
      <DataTableVirtualBody estimateSize={rowHeight} measure />
    </DataTable>
  );
}
