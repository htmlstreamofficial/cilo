"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import {
  writeDataTableUrlState,
  type DataTableUrlFormat,
} from "@/lib/cilo/data-table/data-table-url-state";
import { useDataTableUrlState } from "@/hooks/cilo/data-table/use-data-table-url-state";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  advancedFilter,
  advancedFilterFeatures,
  DataTableFilterMenu,
} from "@/components/ui/cilo/data-table/data-table-filter-menu";
import {
  DataTableSortMenu,
  multiSortFeatures,
} from "@/components/ui/cilo/data-table/data-table-sort-menu";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

export interface Deal {
  id: string;
  company: string;
  owner: string;
  stage: string;
  amount: number;
  closeDate: string;
  renewal: boolean;
}

export type ShareableViewTableProps =
  | {
      // The query string to read instead of window.location.search, e.g.
      // useSearchParams().toString() in Next.js so the server render matches.
      search?: string;
      navigate?: undefined;
    }
  | {
      search: string;
      // Writes each view through a router, e.g. (href, history) => router[history](href).
      navigate: (href: string, history: "replace" | "push") => void;
    };

const DEALS: Deal[] = [
  {
    id: "D-201",
    company: "Harbor Supply Co.",
    owner: "Priya Shah",
    stage: "proposal",
    amount: 18000,
    closeDate: "2026-11-20",
    renewal: false,
  },
  {
    id: "D-202",
    company: "Bluebird Studio",
    owner: "Marcus Lee",
    stage: "won",
    amount: 6400,
    closeDate: "2026-10-28",
    renewal: true,
  },
  {
    id: "D-203",
    company: "Larkspur Hotels",
    owner: "Dana Ortiz",
    stage: "qualified",
    amount: 42000,
    closeDate: "2026-12-15",
    renewal: false,
  },
  {
    id: "D-204",
    company: "Fenwick Labs",
    owner: "Priya Shah",
    stage: "lead",
    amount: 9500,
    closeDate: "2027-01-10",
    renewal: false,
  },
  {
    id: "D-205",
    company: "Orchard Pharmacy",
    owner: "Marcus Lee",
    stage: "proposal",
    amount: 12800,
    closeDate: "2026-11-30",
    renewal: true,
  },
  {
    id: "D-206",
    company: "Copperleaf Studio",
    owner: "Dana Ortiz",
    stage: "lost",
    amount: 7200,
    closeDate: "2026-10-14",
    renewal: false,
  },
  {
    id: "D-207",
    company: "Granite Row Bakery",
    owner: "Priya Shah",
    stage: "qualified",
    amount: 5600,
    closeDate: "2026-12-04",
    renewal: false,
  },
  {
    id: "D-208",
    company: "Tidewater Freight",
    owner: "Marcus Lee",
    stage: "lead",
    amount: 31000,
    closeDate: "2027-02-02",
    renewal: false,
  },
  {
    id: "D-209",
    company: "Maplestone Clinics",
    owner: "Dana Ortiz",
    stage: "won",
    amount: 23500,
    closeDate: "2026-10-09",
    renewal: true,
  },
  {
    id: "D-210",
    company: "Quillfeather Books",
    owner: "Priya Shah",
    stage: "lost",
    amount: 3900,
    closeDate: "2026-10-21",
    renewal: false,
  },
  {
    id: "D-211",
    company: "Saltmarsh Outfitters",
    owner: "Marcus Lee",
    stage: "proposal",
    amount: 8700,
    closeDate: "2026-12-18",
    renewal: false,
  },
  {
    id: "D-212",
    company: "Ironbark Workshop",
    owner: "Dana Ortiz",
    stage: "won",
    amount: 15000,
    closeDate: "2026-10-30",
    renewal: false,
  },
  {
    id: "D-213",
    company: "Wren & Vale Interiors",
    owner: "Priya Shah",
    stage: "qualified",
    amount: 11200,
    closeDate: "2027-01-22",
    renewal: true,
  },
  {
    id: "D-214",
    company: "Northgate Dental",
    owner: "Marcus Lee",
    stage: "lead",
    amount: 4800,
    closeDate: "2027-01-29",
    renewal: false,
  },
];

const STAGES = [
  { label: "Lead", value: "lead" },
  { label: "Qualified", value: "qualified" },
  { label: "Proposal", value: "proposal" },
  { label: "Won", value: "won" },
  { label: "Lost", value: "lost" },
];

// The columns a sort or filter in the URL may name; any other one is dropped.
const COLUMN_IDS = [
  "company",
  "owner",
  "stage",
  "amount",
  "closeDate",
  "renewal",
] as const;

const URL_FORMAT: DataTableUrlFormat = { columns: COLUMN_IDS };

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const features = tableFeatures({
  ...dataTableMeta,
  ...advancedFilterFeatures,
  ...multiSortFeatures,
});

const columnHelper = createColumnHelper<typeof features, Deal>();

const columns = columnHelper.columns([
  columnHelper.accessor("id", {
    header: "Deal",
    enableSorting: false,
  }),
  columnHelper.accessor("company", {
    header: "Company",
    cell: (info) => <span className="font-medium">{info.getValue()}</span>,
    ...advancedFilter({ label: "Company" }),
  }),
  columnHelper.accessor("owner", {
    header: "Owner",
    ...advancedFilter({ label: "Owner" }),
  }),
  columnHelper.accessor("stage", {
    header: "Stage",
    cell: (info) =>
      STAGES.find((stage) => stage.value === info.getValue())?.label,
    ...advancedFilter({ label: "Stage", options: STAGES }),
  }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => (
      <span className="tabular-nums">{money.format(info.getValue())}</span>
    ),
    ...advancedFilter({
      label: "Amount",
      variant: "number",
      meta: { align: "end" },
    }),
  }),
  columnHelper.accessor("closeDate", {
    header: "Close date",
    cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
    ...advancedFilter({ label: "Close date", variant: "date" }),
  }),
  columnHelper.accessor("renewal", {
    header: "Renewal",
    cell: (info) => (info.getValue() ? "Yes" : "No"),
    ...advancedFilter({ label: "Renewal", variant: "boolean" }),
  }),
]);

// A sales pipeline whose filter and sort rules live in the query string, so a copied link
// or the back button reopens the same view; rules are JSON in f.<column>, so links run long.
function ShareableViewTable(props: ShareableViewTableProps) {
  const url = useDataTableUrlState({ ...props, ...URL_FORMAT });

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: DEALS,
      getRowId: (deal) => deal.id,
      state: {
        sorting: url.state.sorting,
        columnFilters: url.state.columnFilters,
      },
      onSortingChange: url.onSortingChange,
      onColumnFiltersChange: url.onColumnFiltersChange,
    },
    () => null,
  );

  // The same query string the hook writes, shown at once, before a typed value's pause ends.
  const link = writeDataTableUrlState(url.state, "", URL_FORMAT);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <DataTableFilterMenu table={table} />
        <DataTableSortMenu table={table} />
      </div>
      <DataTable table={table} />
      <p className="text-sm text-muted-foreground">
        View link:{" "}
        {link ? (
          <code className="break-all text-foreground">{link}</code>
        ) : (
          "no filters or sorting, the plain page"
        )}
      </p>
    </div>
  );
}

export { ShareableViewTable };
