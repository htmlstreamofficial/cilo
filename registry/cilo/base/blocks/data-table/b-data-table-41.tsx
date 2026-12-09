"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  booleanFilter,
  booleanFilterFeatures,
} from "@/components/ui/cilo/data-table/data-table-boolean-filter";
import {
  dateFilterFeatures,
  dateRangeFilter,
} from "@/components/ui/cilo/data-table/data-table-date-filter";
import { DataTableNoResults } from "@/components/ui/cilo/data-table/data-table-empty";
import {
  numberRangeFilter,
  rangeFilterFeatures,
} from "@/components/ui/cilo/data-table/data-table-range-filter";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Session {
  id: string;
  // An ISO calendar day, e.g. "2026-11-18".
  day: string;
  time: string;
  session: string;
  speaker: string;
  minutes: number;
  handsOn: boolean;
}

const CAPTION = "Conference programme, 18–20 November 2026.";

const SESSIONS: Session[] = [
  {
    id: "s01",
    day: "2026-11-18",
    time: "09:00",
    session: "Opening keynote",
    speaker: "Ana Ruiz",
    minutes: 45,
    handsOn: false,
  },
  {
    id: "s02",
    day: "2026-11-18",
    time: "10:00",
    session: "State of the web",
    speaker: "Tom Becker",
    minutes: 30,
    handsOn: false,
  },
  {
    id: "s03",
    day: "2026-11-18",
    time: "10:45",
    session: "Workshop: Accessible tables",
    speaker: "Lena Fox",
    minutes: 90,
    handsOn: true,
  },
  {
    id: "s04",
    day: "2026-11-18",
    time: "13:30",
    session: "Shipping faster",
    speaker: "Dana Ortiz",
    minutes: 40,
    handsOn: false,
  },
  {
    id: "s05",
    day: "2026-11-18",
    time: "15:00",
    session: "Lab: Design tokens",
    speaker: "Priya Shah",
    minutes: 60,
    handsOn: true,
  },
  {
    id: "s06",
    day: "2026-11-19",
    time: "09:00",
    session: "Data at the edge",
    speaker: "Marcus Lee",
    minutes: 30,
    handsOn: false,
  },
  {
    id: "s07",
    day: "2026-11-19",
    time: "10:00",
    session: "Lab: Testing UI",
    speaker: "Hannah Okafor",
    minutes: 120,
    handsOn: true,
  },
  {
    id: "s08",
    day: "2026-11-19",
    time: "13:00",
    session: "Forms that forgive",
    speaker: "Ken Watanabe",
    minutes: 40,
    handsOn: false,
  },
  {
    id: "s09",
    day: "2026-11-19",
    time: "14:30",
    session: "Workshop: Charts",
    speaker: "Ana Ruiz",
    minutes: 90,
    handsOn: true,
  },
  {
    id: "s10",
    day: "2026-11-20",
    time: "09:30",
    session: "Motion with care",
    speaker: "Tom Becker",
    minutes: 30,
    handsOn: false,
  },
  {
    id: "s11",
    day: "2026-11-20",
    time: "11:00",
    session: "Lab: Server components",
    speaker: "Lena Fox",
    minutes: 60,
    handsOn: true,
  },
  {
    id: "s12",
    day: "2026-11-20",
    time: "14:00",
    session: "Closing panel",
    speaker: "Dana Ortiz",
    minutes: 45,
    handsOn: false,
  },
];

// The programme's one locale: its days, the Day filter's range and the Length filter's minutes.
const LOCALE = "en-GB";

// A calendar day as the Day column writes it, e.g. "Wed 18 Nov"; read in UTC, so the
// day never shifts with the reader's time zone.
const DAY_FORMAT = new Intl.DateTimeFormat(LOCALE, {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// The component's fragments: filtering with the three typed filters.
const features = tableFeatures({
  ...dataTableMeta,
  ...filteringFeatures,
  ...dateFilterFeatures,
  ...rangeFilterFeatures,
  ...booleanFilterFeatures,
});

const columnHelper = createColumnHelper<typeof features, Session>();

const columns = columnHelper.columns([
  columnHelper.accessor("day", {
    header: "Day",
    cell: ({ getValue }) =>
      DAY_FORMAT.format(new Date(`${getValue()}T00:00:00Z`)),
    ...dateRangeFilter({ label: "Day", locale: LOCALE }),
  }),
  columnHelper.accessor("time", { header: "Time" }),
  columnHelper.accessor("session", {
    header: "Session",
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
    meta: { label: "Session" },
  }),
  columnHelper.accessor("speaker", { header: "Speaker" }),
  columnHelper.accessor("minutes", {
    header: "Length",
    cell: ({ getValue }) => `${getValue()} min`,
    ...numberRangeFilter({
      label: "Length",
      format: { style: "unit", unit: "minute" },
      locale: LOCALE,
      meta: { align: "end" },
    }),
  }),
  columnHelper.accessor("handsOn", {
    header: "Hands-on",
    cell: ({ getValue }) => (getValue() ? "Yes" : "No"),
    ...booleanFilter({ label: "Hands-on" }),
  }),
]);

// A conference programme with typed toolbar filters: a day range, a length range and a
// hands-on toggle.
function ProgrammeFiltersTable() {
  // No selected state: the render reads none, so a filter redraws the parts subscribed to it.
  const table = useTable(
    {
      features,
      columns,
      data: SESSIONS,
      getRowId: (session) => session.id,
    },
    () => null,
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "session", placeholder: "Search sessions..." }}
      />
      <DataTable
        table={table}
        caption={CAPTION}
        empty={<DataTableNoResults table={table} />}
      />
    </div>
  );
}

export { ProgrammeFiltersTable };
