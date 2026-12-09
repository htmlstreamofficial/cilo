"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type RowPinningState,
} from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTablePagination,
  paginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";
import {
  createRowPinColumn,
  rowPinningFeatures,
} from "@/components/ui/cilo/data-table/data-table-row-pinning";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

export type Severity = "SEV1" | "SEV2" | "SEV3" | "SEV4";

export interface Incident {
  id: string;
  title: string;
  service: string;
  severity: Severity;
  // An ISO timestamp in UTC.
  opened: string;
}

// Newest first, six pages of four.
const INCIDENTS: Incident[] = [
  {
    id: "INC-2418",
    title: "Search results lag behind catalog updates",
    service: "search",
    severity: "SEV3",
    opened: "2026-11-05T08:52:00Z",
  },
  {
    id: "INC-2417",
    title: "Webhook deliveries retrying in a loop",
    service: "webhooks",
    severity: "SEV2",
    opened: "2026-11-05T06:17:00Z",
  },
  {
    id: "INC-2416",
    title: "Password reset emails delayed",
    service: "notifications",
    severity: "SEV3",
    opened: "2026-11-04T22:40:00Z",
  },
  {
    id: "INC-2415",
    title: "Dashboard charts show stale totals",
    service: "reporting",
    severity: "SEV4",
    opened: "2026-11-04T19:05:00Z",
  },
  {
    id: "INC-2414",
    title: "Card payments declined in one region",
    service: "payments",
    severity: "SEV1",
    opened: "2026-11-04T15:33:00Z",
  },
  {
    id: "INC-2413",
    title: "Image uploads over 10 MB time out",
    service: "media",
    severity: "SEV3",
    opened: "2026-11-04T11:48:00Z",
  },
  {
    id: "INC-2412",
    title: "Session tokens expire early",
    service: "auth",
    severity: "SEV2",
    opened: "2026-11-04T07:21:00Z",
  },
  {
    id: "INC-2411",
    title: "CSV export drops the last row",
    service: "reporting",
    severity: "SEV4",
    opened: "2026-11-03T21:56:00Z",
  },
  {
    id: "INC-2410",
    title: "Inventory counts drift after returns",
    service: "inventory",
    severity: "SEV3",
    opened: "2026-11-03T16:14:00Z",
  },
  {
    id: "INC-2409",
    title: "Checkout requests failing with 502",
    service: "checkout",
    severity: "SEV1",
    opened: "2026-11-03T13:02:00Z",
  },
  {
    id: "INC-2408",
    title: "Push notifications sent twice",
    service: "notifications",
    severity: "SEV3",
    opened: "2026-11-03T09:37:00Z",
  },
  {
    id: "INC-2407",
    title: "Slow queries on the orders replica",
    service: "database",
    severity: "SEV2",
    opened: "2026-11-02T23:11:00Z",
  },
  {
    id: "INC-2406",
    title: "Rate limiter blocks internal jobs",
    service: "gateway",
    severity: "SEV2",
    opened: "2026-11-02T18:45:00Z",
  },
  {
    id: "INC-2405",
    title: "Typo in the shipping confirmation",
    service: "notifications",
    severity: "SEV4",
    opened: "2026-11-02T14:20:00Z",
  },
  {
    id: "INC-2404",
    title: "Coupon codes applied twice",
    service: "checkout",
    severity: "SEV2",
    opened: "2026-11-02T10:08:00Z",
  },
  {
    id: "INC-2403",
    title: "Cache hit rate below 60%",
    service: "edge",
    severity: "SEV3",
    opened: "2026-11-01T20:52:00Z",
  },
  {
    id: "INC-2402",
    title: "Scheduled reports skipped overnight",
    service: "reporting",
    severity: "SEV3",
    opened: "2026-11-01T15:30:00Z",
  },
  {
    id: "INC-2401",
    title: "Primary database failover",
    service: "database",
    severity: "SEV1",
    opened: "2026-11-01T04:17:00Z",
  },
  {
    id: "INC-2400",
    title: "Login page slow on mobile",
    service: "auth",
    severity: "SEV3",
    opened: "2026-10-31T21:44:00Z",
  },
  {
    id: "INC-2399",
    title: "Refunds stuck in pending",
    service: "payments",
    severity: "SEV2",
    opened: "2026-10-31T13:26:00Z",
  },
  {
    id: "INC-2398",
    title: "Search suggestions empty for accented words",
    service: "search",
    severity: "SEV4",
    opened: "2026-10-31T08:03:00Z",
  },
  {
    id: "INC-2397",
    title: "Disk usage alert on log workers",
    service: "logging",
    severity: "SEV3",
    opened: "2026-10-30T22:39:00Z",
  },
  {
    id: "INC-2396",
    title: "Status page DNS misrouted",
    service: "edge",
    severity: "SEV2",
    opened: "2026-10-30T17:15:00Z",
  },
];

// The open SEV1 is kept on top, the last postmortem's incident at the bottom.
const PINNED: RowPinningState = { top: ["INC-2409"], bottom: ["INC-2401"] };
const PAGE_SIZES = [4, 8, 12];

const SEVERITY_VARIANT: Record<
  Severity,
  "destructive" | "secondary" | "outline"
> = {
  SEV1: "destructive",
  SEV2: "secondary",
  SEV3: "outline",
  SEV4: "outline",
};

// UTC, so the server and every reader print the same time.
const openedAt = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "UTC",
  timeZoneName: "short",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...paginationFeatures,
  ...rowPinningFeatures,
});

const columnHelper = createColumnHelper<typeof features, Incident>();

const columns = columnHelper.columns([
  createRowPinColumn<typeof features, Incident>({
    getRowLabel: (row) => row.original.id,
    bottom: true,
  }),
  columnHelper.accessor("id", {
    meta: { label: "Incident" },
    header: "Incident",
    cell: ({ row }) => (
      <div className="flex flex-col">
        <span className="font-mono text-xs text-muted-foreground">
          {row.original.id}
        </span>
        <span className="font-medium">{row.original.title}</span>
      </div>
    ),
  }),
  columnHelper.accessor("service", {
    meta: { label: "Service" },
    header: "Service",
    cell: (info) => <span className="font-mono">{info.getValue()}</span>,
  }),
  columnHelper.accessor("severity", {
    meta: { label: "Severity" },
    header: "Severity",
    cell: (info) => (
      <Badge variant={SEVERITY_VARIANT[info.getValue()]}>
        {info.getValue()}
      </Badge>
    ),
  }),
  columnHelper.accessor("opened", {
    meta: { label: "Opened", align: "end" },
    header: "Opened",
    cell: (info) => (
      <time dateTime={info.getValue()} className="tabular-nums">
        {openedAt.format(new Date(info.getValue()))}
      </time>
    ),
  }),
]);

export function PinnedIncidentsTable() {
  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: INCIDENTS,
      getRowId: (row) => row.id,
      keepPinnedRows: true,
      initialState: {
        pagination: { pageIndex: 0, pageSize: PAGE_SIZES[0]! },
        rowPinning: PINNED,
      },
    },
    () => null,
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTable table={table} />
      <div className="flex flex-wrap items-center justify-between gap-4">
        <table.Subscribe
          selector={(state) => ({
            rowPinning: state.rowPinning,
            pagination: state.pagination,
          })}
        >
          {() => {
            const pinned =
              table.getTopRows().length + table.getBottomRows().length;

            return (
              <p className="px-2 text-sm text-muted-foreground tabular-nums">
                {pinned} pinned · {table.getCenterRows().length} of{" "}
                {INCIDENTS.length} on this page
              </p>
            );
          }}
        </table.Subscribe>
        <DataTablePagination table={table} pageSizes={PAGE_SIZES} />
      </div>
    </div>
  );
}
