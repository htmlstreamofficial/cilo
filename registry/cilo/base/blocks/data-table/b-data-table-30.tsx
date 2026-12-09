"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableHeader,
} from "@/components/ui/cilo/data-table/data-table";
import { DataTableSkeleton } from "@/components/ui/cilo/data-table/data-table-skeleton";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import { Skeleton } from "@/components/ui/skeleton";

type Invoice = {
  id: string;
  customer: string;
  amount: string;
};

type Status = "loading" | "ready" | "refreshing" | "failed";

const FIRST: Invoice[] = [
  { id: "INV-2041", customer: "Kiln & Co", amount: "$864.00" },
  { id: "INV-2040", customer: "Ines Moreau", amount: "$128.00" },
  { id: "INV-2039", customer: "Priya Nair", amount: "$212.00" },
];
const LATER: Invoice[] = [
  { id: "INV-2042", customer: "Tom Achebe", amount: "$64.50" },
  ...FIRST,
];
// Fixed demo clock: each successful answer stamps the next time.
const TIMES = ["10:42 AM", "10:47 AM"];
const DELAY = 700;

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Invoice>();

// Each column's skeleton is the placeholder its cells show on the first load.
const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "Invoice",
    meta: { skeleton: <Skeleton className="h-4 w-16" /> },
  }),
  columnHelper.accessor("customer", {
    header: "Customer",
    meta: { skeleton: <Skeleton className="h-4 w-24" /> },
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end", skeleton: <Skeleton className="ms-auto h-4 w-14" /> },
  }),
]);

// The demo server answers the first load, fails the first refresh so Retry
// can be tried, then answers again with one more invoice.
function useInvoices() {
  const [status, setStatus] = React.useState<Status>("loading");
  const [rows, setRows] = React.useState<Invoice[]>([]);
  const [loadedAt, setLoadedAt] = React.useState("");
  const calls = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  const request = React.useCallback(() => {
    const call = calls.current++;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      if (call === 1) return setStatus("failed");
      setRows(call === 0 ? FIRST : LATER);
      setLoadedAt(TIMES[Math.min(call, 1)]!);
      setStatus("ready");
    }, DELAY);
  }, []);

  React.useEffect(() => {
    request();
    return () => clearTimeout(timer.current);
  }, [request]);

  const refresh = () => {
    setStatus("refreshing");
    request();
  };

  return { status, rows, loadedAt, refresh };
}

const MESSAGES: Record<Status, (at: string) => string> = {
  loading: () => "Loading invoices…",
  refreshing: () => "Updating…",
  failed: (at) => `Couldn't refresh. Showing invoices from ${at}.`,
  ready: (at) => `Updated ${at}`,
};

// One region for every collection state: skeleton rows under the real heads
// first, then a refresh or a failed one keeps the last rows and says so.
function LoadRefreshRetryTable() {
  const id = React.useId();
  const { status, rows, loadedAt, refresh } = useInvoices();
  // One button, so Refresh turns into Retry and back in place.
  const busy = status === "loading" || status === "refreshing";

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    { features, columns, data: rows, getRowId: (invoice) => invoice.id },
    () => null,
  );

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex items-center gap-2">
        <h3 id={`${id}-title`} className="text-sm font-medium">
          Invoices
        </h3>
        <p
          role="status"
          className={cn(
            "ms-auto text-sm",
            status === "failed" ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {MESSAGES[status](loadedAt)}
        </p>
        <Button variant="outline" size="sm" disabled={busy} onClick={refresh}>
          <IconPlaceholder
            lucide="RefreshCwIcon"
            hugeicons="RefreshIcon"
            phosphor="ArrowsClockwiseIcon"
            tabler="IconRefresh"
            remixicon="RiRefreshLine"
            data-icon="inline-start"
          />
          {status === "failed" ? "Retry" : "Refresh"}
        </Button>
      </div>
      <DataTable
        table={table}
        frame={false}
        tableProps={{
          "aria-labelledby": `${id}-title`,
          "aria-busy": busy || undefined,
        }}
      >
        <DataTableHeader />
        {status === "loading" ? (
          <DataTableSkeleton rows={3} />
        ) : (
          <DataTableBody />
        )}
      </DataTable>
    </div>
  );
}

export { LoadRefreshRetryTable };
