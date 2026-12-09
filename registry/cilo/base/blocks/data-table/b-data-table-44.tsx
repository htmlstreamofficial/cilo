"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  actionBarFeatures,
  DataTableActionBar,
  DataTableActionBarAction,
} from "@/components/ui/cilo/data-table/data-table-action-bar";
import { DataTableEmptyState } from "@/components/ui/cilo/data-table/data-table-empty";
import { DataTableExportButton } from "@/components/ui/cilo/data-table/data-table-export";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Ticket {
  id: string;
  subject: string;
  requester: string;
  priority: "High" | "Normal" | "Low";
  updatedAt: string;
}

const TICKETS: Ticket[] = [
  {
    id: "T-481",
    subject: "Refund not received",
    requester: "Olivia Martin",
    priority: "High",
    updatedAt: "2026-11-04",
  },
  {
    id: "T-482",
    subject: "Can't reset password",
    requester: "Noah Wilson",
    priority: "Normal",
    updatedAt: "2026-11-04",
  },
  {
    id: "T-483",
    subject: "Invoice shows the wrong address",
    requester: "Mia Chen",
    priority: "Low",
    updatedAt: "2026-11-03",
  },
  {
    id: "T-484",
    subject: "Order arrived damaged",
    requester: "Jackson Lee",
    priority: "High",
    updatedAt: "2026-11-03",
  },
  {
    id: "T-485",
    subject: "Change delivery date",
    requester: "Ava Garcia",
    priority: "Normal",
    updatedAt: "2026-11-02",
  },
  {
    id: "T-486",
    subject: "Two charges for one order",
    requester: "Liam Johnson",
    priority: "High",
    updatedAt: "2026-11-02",
  },
  {
    id: "T-487",
    subject: "Add a second user",
    requester: "Sofia Davis",
    priority: "Low",
    updatedAt: "2026-11-01",
  },
  {
    id: "T-488",
    subject: "Export my data",
    requester: "Ethan Brown",
    priority: "Normal",
    updatedAt: "2026-10-31",
  },
  {
    id: "T-489",
    subject: "Close my account",
    requester: "Isabella Nguyen",
    priority: "Low",
    updatedAt: "2026-10-30",
  },
];

// A date-only ISO string is read as UTC midnight, so formatting in UTC keeps its day.
const UPDATED = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...selectionFeatures,
  ...actionBarFeatures,
});

const columnHelper = createColumnHelper<typeof features, Ticket>();

const columns = columnHelper.columns([
  createSelectColumn<typeof features, Ticket>({
    getRowLabel: (row) => `Select ${row.original.subject}`,
  }),
  columnHelper.accessor("subject", {
    header: "Subject",
    cell: ({ row }) => (
      <span className="font-medium">{row.original.subject}</span>
    ),
  }),
  columnHelper.accessor("requester", { header: "Requester" }),
  columnHelper.accessor("priority", { header: "Priority" }),
  columnHelper.accessor("updatedAt", {
    header: "Updated",
    cell: ({ row }) => (
      <span className="text-muted-foreground tabular-nums">
        {UPDATED.format(new Date(row.original.updatedAt))}
      </span>
    ),
  }),
]);

interface TicketInboxProps {
  // Told which tickets were resolved; the inbox drops them itself as a stand-in.
  onResolve?: (ids: string[]) => void;
}

// A support inbox whose selection opens a bar at the bottom of the viewport: export the
// picked tickets as CSV or resolve them, until the inbox is all caught up.
function TicketInbox({ onResolve }: TicketInboxProps) {
  const [tickets, setTickets] = React.useState(TICKETS);
  // Each outcome is a new node, so resolving the same count again is said again.
  const [outcome, setOutcome] = React.useState({ text: "", id: 0 });
  const frame = React.useRef<HTMLDivElement>(null);

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: tickets,
      getRowId: (ticket) => ticket.id,
      enableRowSelection: true,
    },
    () => null,
  );

  // The checkbox focus came from leaves with its row, so focus moves to the table first.
  function resolve(ids: string[]) {
    frame.current?.focus();
    onResolve?.(ids);
    setTickets((current) =>
      current.filter((ticket) => !ids.includes(ticket.id)),
    );
    setOutcome((last) => ({
      text: `Resolved ${ids.length} ${ids.length === 1 ? "ticket" : "tickets"}.`,
      id: last.id + 1,
    }));
    table.resetRowSelection(true);
  }

  return (
    <div className="flex flex-col gap-4">
      <DataTable
        ref={frame}
        tabIndex={-1}
        role="region"
        aria-label="Tickets"
        table={table}
        empty={
          <DataTableEmptyState
            icon={
              <IconPlaceholder
                lucide="InboxIcon"
                hugeicons="InboxIcon"
                phosphor="TrayIcon"
                tabler="IconInbox"
                remixicon="RiInboxLine"
              />
            }
            title="All caught up"
            description="New tickets will show here."
          />
        }
      />
      <DataTableActionBar table={table}>
        {({ ids }) => (
          <>
            <DataTableExportButton
              table={table}
              onlySelected
              filename="tickets"
            />
            <DataTableActionBarAction onClick={() => resolve(ids)}>
              <IconPlaceholder
                lucide="CheckIcon"
                hugeicons="Tick02Icon"
                phosphor="CheckIcon"
                tabler="IconCheck"
                remixicon="RiCheckLine"
                data-icon="inline-start"
              />
              Resolve
            </DataTableActionBarAction>
          </>
        )}
      </DataTableActionBar>
      <p role="status" className="sr-only">
        <span key={outcome.id}>{outcome.text}</span>
      </p>
    </div>
  );
}

export { TicketInbox };
