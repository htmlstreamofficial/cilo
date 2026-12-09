"use client";

import * as React from "react";
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  filterFn_equals,
  tableFeatures,
  useTable,
  type ColumnFiltersState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Status = "over" | "at" | "under";

type Crew = {
  lead: string;
  trade: string;
  load: number;
};

const CREWS: Crew[] = [
  { lead: "Ines Moreau", trade: "Drywall", load: 112 },
  { lead: "Tom Achebe", trade: "Electrical", load: 96 },
  { lead: "Priya Nair", trade: "Plumbing", load: 74 },
  { lead: "Lena Fischer", trade: "Framing", load: 104 },
  { lead: "Omar Haddad", trade: "Roofing", load: 58 },
  { lead: "Grace Kim", trade: "HVAC", load: 91 },
  { lead: "Mateo Silva", trade: "Concrete", load: 83 },
  { lead: "Ada Okafor", trade: "Painting", load: 66 },
];

const FILTERS: { value: Status | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "over", label: "Over capacity" },
  { value: "at", label: "At capacity" },
  { value: "under", label: "Under" },
];

const STATUS_LABEL: Record<Status, string> = {
  over: "Over capacity",
  at: "At capacity",
  under: "Under",
};

// Status is derived from the load, so the counts always match the rows.
function statusOf(crew: Crew): Status {
  if (crew.load > 100) return "over";
  return crew.load >= 90 ? "at" : "under";
}

function matches(crew: Crew, filter: Status | "all") {
  return filter === "all" || statusOf(crew) === filter;
}

const features = tableFeatures({
  ...dataTableMeta,
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
});

const columnHelper = createColumnHelper<typeof features, Crew>();

const columns = columnHelper.columns([
  columnHelper.accessor("lead", { header: "Lead" }),
  columnHelper.accessor("trade", { header: "Trade" }),
  columnHelper.accessor(statusOf, {
    id: "status",
    header: "Status",
    cell: ({ getValue }) => STATUS_LABEL[getValue()],
    filterFn: filterFn_equals,
  }),
  // Load reads from the right, its head and its cells alike.
  columnHelper.accessor("load", {
    header: "Load",
    meta: { align: "end" },
    cell: ({ row }) => <>{row.original.load}%</>,
  }),
]);

// The tabs filter the rows; each counts its matches from the data itself, and
// the line under the table measures what is shown against every row.
function StatusTabsTable() {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([
    { id: "status", value: "over" },
  ]);
  const table = useTable({
    features,
    data: CREWS,
    columns,
    state: { columnFilters },
    onColumnFiltersChange: setColumnFilters,
  });
  const status = table.getColumn("status");
  const filter = (status?.getFilterValue() as Status | undefined) ?? "all";

  return (
    <Tabs
      value={filter}
      // The tab is the status column's filter; All sets none.
      onValueChange={(value) =>
        status?.setFilterValue(value === "all" ? undefined : value)
      }
      className="w-full"
    >
      <TabsList
        aria-label="Filter by status"
        className="max-w-full justify-start overflow-x-auto"
      >
        {FILTERS.map((option) => (
          // A narrow list scrolls on its own; the focused tab is brought fully into it.
          <TabsTrigger
            key={option.value}
            value={option.value}
            onFocus={(event) =>
              event.currentTarget.scrollIntoView({
                block: "nearest",
                inline: "nearest",
              })
            }
          >
            {option.label}{" "}
            <span className="text-muted-foreground tabular-nums">
              {CREWS.filter((crew) => matches(crew, option.value)).length}
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      {FILTERS.map((option) => (
        <TabsContent key={option.value} value={option.value}>
          <div className="flex flex-col gap-2">
            <DataTable
              table={table}
              frame={false}
              tableProps={{ "aria-label": "Crews" }}
              empty="No rows with this status."
            />
            <p className="text-sm text-muted-foreground">
              Showing {table.getRowModel().rows.length} of 8
            </p>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}

export { StatusTabsTable };
