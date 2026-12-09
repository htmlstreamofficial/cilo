"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type HeaderContext,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  columnOrderFeatures,
  DataTableColumnDnd,
  withColumnDragHandle,
} from "@/components/ui/cilo/data-table/data-table-column-dnd";
import {
  resizingFeatures,
  resizingOptions,
  withColumnResizer,
} from "@/components/ui/cilo/data-table/data-table-column-resizer";
import {
  DataTableColumnPinMenu,
  pinningFeatures,
} from "@/components/ui/cilo/data-table/data-table-pin-menu";
import {
  dataTableMeta,
  getColumnLabel,
  getColumnMeta,
} from "@/components/ui/cilo/data-table/data-table-types";

interface Shipment {
  id: string;
  customer: string;
  origin: string;
  destination: string;
  carrier: string;
  weightKg: number;
  pieces: number;
  eta: string;
  status: string;
}

const SHIPMENTS: Shipment[] = [
  {
    id: "SHP-2041",
    customer: "Northwind Foods",
    origin: "Rotterdam",
    destination: "Chicago",
    carrier: "Bluewater Lines",
    weightKg: 1240,
    pieces: 14,
    eta: "2026-11-18",
    status: "In transit",
  },
  {
    id: "SHP-2042",
    customer: "Fenwick Labs",
    origin: "Hamburg",
    destination: "Toronto",
    carrier: "Northline Freight",
    weightKg: 380,
    pieces: 3,
    eta: "2026-11-12",
    status: "Customs",
  },
  {
    id: "SHP-2043",
    customer: "Larkspur Hotels",
    origin: "Valencia",
    destination: "Miami",
    carrier: "Bluewater Lines",
    weightKg: 2910,
    pieces: 22,
    eta: "2026-11-25",
    status: "Booked",
  },
  {
    id: "SHP-2044",
    customer: "Ashgrove Clinics",
    origin: "Antwerp",
    destination: "Boston",
    carrier: "Meridian Cargo",
    weightKg: 640,
    pieces: 8,
    eta: "2026-11-14",
    status: "In transit",
  },
  {
    id: "SHP-2045",
    customer: "Copperfield Tools",
    origin: "Gdansk",
    destination: "Montreal",
    carrier: "Northline Freight",
    weightKg: 4120,
    pieces: 31,
    eta: "2026-11-29",
    status: "Booked",
  },
  {
    id: "SHP-2046",
    customer: "Brightwater Farms",
    origin: "Le Havre",
    destination: "Savannah",
    carrier: "Saltmarsh Shipping",
    weightKg: 1875,
    pieces: 12,
    eta: "2026-11-03",
    status: "Delivered",
  },
  {
    id: "SHP-2047",
    customer: "Kestrel Outdoor",
    origin: "Felixstowe",
    destination: "Halifax",
    carrier: "Meridian Cargo",
    weightKg: 960,
    pieces: 6,
    eta: "2026-11-16",
    status: "Customs",
  },
  {
    id: "SHP-2048",
    customer: "Orchard Lane Bakery",
    origin: "Genoa",
    destination: "New York",
    carrier: "Bluewater Lines",
    weightKg: 520,
    pieces: 4,
    eta: "2026-11-21",
    status: "In transit",
  },
  {
    id: "SHP-2049",
    customer: "Pinecrest Schools",
    origin: "Bremerhaven",
    destination: "Baltimore",
    carrier: "Saltmarsh Shipping",
    weightKg: 2230,
    pieces: 18,
    eta: "2026-11-27",
    status: "Booked",
  },
  {
    id: "SHP-2050",
    customer: "Tidewater Textiles",
    origin: "Lisbon",
    destination: "Houston",
    carrier: "Northline Freight",
    weightKg: 1515,
    pieces: 10,
    eta: "2026-10-30",
    status: "Delivered",
  },
];

const weight = new Intl.NumberFormat("en-US");

// A date-only ISO string is read as UTC midnight, so it is shown in UTC.
const day = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...pinningFeatures,
  ...resizingFeatures,
  ...columnOrderFeatures,
});

const columnHelper = createColumnHelper<typeof features, Shipment>();

// The column's label, then its pin menu; an end-aligned column keeps the label by the menu.
function PinnableHeader<TValue>({
  column,
}: HeaderContext<typeof features, Shipment, TValue>) {
  const end = getColumnMeta(column).align === "end";

  return (
    <>
      <span className={cn("truncate", end && "ms-auto")}>
        {getColumnLabel(column)}
      </span>
      <DataTableColumnPinMenu
        column={column}
        className={cn(!end && "ms-auto")}
      />
    </>
  );
}

// Every column is sized between a floor that leaves room for its grip, label and pin menu
// and a ceiling, the widths Home and End on its resize handle take it to.
const columns = withColumnResizer(
  withColumnDragHandle(
    columnHelper.columns([
      columnHelper.accessor("id", {
        meta: { label: "Shipment" },
        header: PinnableHeader,
        cell: (info) => <span className="font-medium">{info.getValue()}</span>,
        size: 140,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("customer", {
        meta: { label: "Customer" },
        header: PinnableHeader,
        size: 180,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("origin", {
        meta: { label: "Origin" },
        header: PinnableHeader,
        size: 140,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("destination", {
        meta: { label: "Destination" },
        header: PinnableHeader,
        size: 150,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("carrier", {
        meta: { label: "Carrier" },
        header: PinnableHeader,
        size: 170,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("weightKg", {
        meta: { label: "Weight", align: "end" },
        header: PinnableHeader,
        cell: (info) => (
          <span className="tabular-nums">
            {weight.format(info.getValue())} kg
          </span>
        ),
        size: 130,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("pieces", {
        meta: { label: "Pieces", align: "end" },
        header: PinnableHeader,
        cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
        size: 120,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("eta", {
        meta: { label: "ETA" },
        header: PinnableHeader,
        cell: (info) => day.format(new Date(info.getValue())),
        size: 140,
        minSize: 120,
        maxSize: 360,
      }),
      columnHelper.accessor("status", {
        meta: { label: "Status" },
        header: PinnableHeader,
        size: 130,
        minSize: 120,
        maxSize: 360,
      }),
    ]),
  ),
);

function ColumnLayoutTable() {
  // No selected state: the render reads none, so a resize, pin or move redraws the parts
  // subscribed to it, not this owner.
  const table = useTable(
    {
      features,
      columns,
      data: SHIPMENTS,
      getRowId: (shipment) => shipment.id,
      ...resizingOptions,
      initialState: { columnPinning: { start: ["id"], end: [] } },
    },
    () => null,
  );

  return (
    <DataTableColumnDnd table={table}>
      <DataTable table={table} />
    </DataTableColumnDnd>
  );
}

export { ColumnLayoutTable, type Shipment };
