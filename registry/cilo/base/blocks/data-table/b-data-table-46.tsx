"use client";

import {
  cellSpanningFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import {
  facetedFilter,
  facetedFilterFeatures,
} from "@/components/ui/cilo/data-table/data-table-faceted-filter";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import {
  dataTableMeta,
  type DataTableColumnOption,
} from "@/components/ui/cilo/data-table/data-table-types";

interface Shift {
  id: string;
  // An ISO calendar day, e.g. "2026-11-16".
  day: string;
  ward: string;
  shift: string;
  person: string;
}

const CAPTION = "Nursing rota, 16–18 November 2026.";

// Held by ward, as the wards send them in; the table shows them by day.
const SHIFTS: Shift[] = [
  {
    id: "r01",
    day: "2026-11-16",
    ward: "Cardiology",
    shift: "Early",
    person: "Amara Okoye",
  },
  {
    id: "r02",
    day: "2026-11-16",
    ward: "Cardiology",
    shift: "Late",
    person: "Ben Carter",
  },
  {
    id: "r03",
    day: "2026-11-17",
    ward: "Cardiology",
    shift: "Early",
    person: "Amara Okoye",
  },
  {
    id: "r04",
    day: "2026-11-17",
    ward: "Cardiology",
    shift: "Night",
    person: "Chloe Diaz",
  },
  {
    id: "r05",
    day: "2026-11-18",
    ward: "Cardiology",
    shift: "Early",
    person: "Ben Carter",
  },
  {
    id: "r06",
    day: "2026-11-16",
    ward: "Maternity",
    shift: "Early",
    person: "Dev Patel",
  },
  {
    id: "r07",
    day: "2026-11-16",
    ward: "Maternity",
    shift: "Night",
    person: "Ella Novak",
  },
  {
    id: "r08",
    day: "2026-11-17",
    ward: "Maternity",
    shift: "Late",
    person: "Dev Patel",
  },
  {
    id: "r09",
    day: "2026-11-18",
    ward: "Maternity",
    shift: "Early",
    person: "Amara Okoye",
  },
  {
    id: "r10",
    day: "2026-11-18",
    ward: "Maternity",
    shift: "Late",
    person: "Ella Novak",
  },
  {
    id: "r11",
    day: "2026-11-16",
    ward: "Paediatrics",
    shift: "Late",
    person: "Finn Walsh",
  },
  {
    id: "r12",
    day: "2026-11-17",
    ward: "Paediatrics",
    shift: "Early",
    person: "Finn Walsh",
  },
  {
    id: "r13",
    day: "2026-11-17",
    ward: "Paediatrics",
    shift: "Late",
    person: "Grace Kim",
  },
  {
    id: "r14",
    day: "2026-11-18",
    ward: "Paediatrics",
    shift: "Night",
    person: "Grace Kim",
  },
];

const WARDS: DataTableColumnOption[] = [
  { label: "Cardiology", value: "Cardiology" },
  { label: "Maternity", value: "Maternity" },
  { label: "Paediatrics", value: "Paediatrics" },
];

// A calendar day as the Day column writes it, e.g. "Mon 16 Nov"; read in UTC, so the
// day never shifts with the reader's time zone.
const DAY_FORMAT = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// The component's fragments: sorting, the search box and the Ward facets, plus the core's spans.
const features = tableFeatures({
  ...dataTableMeta,
  ...sortingFeatures,
  ...filteringFeatures,
  ...facetedFilterFeatures,
  cellSpanningFeature,
});

const columnHelper = createColumnHelper<typeof features, Shift>();

const columns = columnHelper.columns([
  columnHelper.accessor("day", {
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    cell: ({ getValue }) =>
      DAY_FORMAT.format(new Date(`${getValue()}T00:00:00Z`)),
    spanRows: true,
    meta: { label: "Day", rowHeader: true },
  }),
  columnHelper.accessor("ward", {
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    // A ward merges only within its day, so no run reaches across a Day cell's edge.
    spanRows: ({ value, anchorValue, row, anchorRow }) =>
      value === anchorValue && row.original.day === anchorRow.original.day,
    ...facetedFilter({ label: "Ward", options: WARDS }),
  }),
  columnHelper.accessor("shift", { header: "Shift", enableSorting: false }),
  columnHelper.accessor("person", {
    header: ({ column }) => <DataTableColumnHeader column={column} />,
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
    meta: { label: "Person" },
  }),
]);

// A hospital's shift rota by day: equal neighbouring days and wards merge into one cell,
// and the spans follow every sort and filter.
function ShiftRotaTable() {
  // No selected state: the render reads none, so a sort or filter redraws the parts subscribed to it.
  const table = useTable(
    {
      features,
      columns,
      data: SHIFTS,
      getRowId: (shift) => shift.id,
      initialState: { sorting: [{ id: "day", desc: false }] },
    },
    () => null,
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "person", placeholder: "Filter people..." }}
      />
      <DataTable table={table} caption={CAPTION} />
    </div>
  );
}

export { ShiftRotaTable };
