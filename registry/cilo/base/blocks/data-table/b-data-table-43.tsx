"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableGroupingMenu,
  groupedCell,
  groupingFeatures,
} from "@/components/ui/cilo/data-table/data-table-grouping";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

export interface Sale {
  id: string;
  region: string;
  rep: string;
  product: string;
  units: number;
  revenue: number;
}

// One quarter's sales; list prices are Starter 99, Pro 499 and Team 799.
const SALES: Sale[] = [
  {
    id: "s1",
    region: "North",
    rep: "Priya Shah",
    product: "Starter",
    units: 12,
    revenue: 1188,
  },
  {
    id: "s2",
    region: "North",
    rep: "Marcus Lee",
    product: "Pro",
    units: 4,
    revenue: 1996,
  },
  {
    id: "s3",
    region: "North",
    rep: "Priya Shah",
    product: "Team",
    units: 2,
    revenue: 1598,
  },
  {
    id: "s4",
    region: "North",
    rep: "Marcus Lee",
    product: "Starter",
    units: 8,
    revenue: 792,
  },
  {
    id: "s5",
    region: "South",
    rep: "Dana Ortiz",
    product: "Starter",
    units: 20,
    revenue: 1980,
  },
  {
    id: "s6",
    region: "South",
    rep: "Dana Ortiz",
    product: "Pro",
    units: 3,
    revenue: 1497,
  },
  {
    id: "s7",
    region: "South",
    rep: "Ken Watanabe",
    product: "Team",
    units: 1,
    revenue: 799,
  },
  {
    id: "s8",
    region: "South",
    rep: "Ken Watanabe",
    product: "Starter",
    units: 15,
    revenue: 1485,
  },
  {
    id: "s9",
    region: "South",
    rep: "Dana Ortiz",
    product: "Team",
    units: 2,
    revenue: 1598,
  },
  {
    id: "s10",
    region: "West",
    rep: "Lena Fox",
    product: "Pro",
    units: 6,
    revenue: 2994,
  },
  {
    id: "s11",
    region: "West",
    rep: "Lena Fox",
    product: "Starter",
    units: 9,
    revenue: 891,
  },
  {
    id: "s12",
    region: "West",
    rep: "Tom Becker",
    product: "Team",
    units: 3,
    revenue: 2397,
  },
  {
    id: "s13",
    region: "West",
    rep: "Tom Becker",
    product: "Pro",
    units: 2,
    revenue: 998,
  },
  {
    id: "s14",
    region: "West",
    rep: "Lena Fox",
    product: "Team",
    units: 1,
    revenue: 799,
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta, ...groupingFeatures });

const columnHelper = createColumnHelper<typeof features, Sale>();

// Region and Rep group; the rest aggregate on each group's row, one function per column.
const columns = columnHelper.columns([
  columnHelper.accessor("region", {
    header: "Region",
    cell: groupedCell(),
  }),
  columnHelper.accessor("rep", {
    header: "Rep",
    cell: groupedCell(),
  }),
  columnHelper.accessor("product", {
    header: "Product",
    enableGrouping: false,
    aggregationFn: "uniqueCount",
    aggregatedCell: ({ getValue }) => {
      // uniqueCount turns the column's strings into a number; getValue keeps the string type.
      const count = Number(getValue());

      return (
        <span className="text-muted-foreground">
          {count} {count === 1 ? "product" : "products"}
        </span>
      );
    },
  }),
  columnHelper.accessor("units", {
    header: "Units",
    meta: { align: "end" },
    enableGrouping: false,
    aggregationFn: "sum",
    cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
    aggregatedCell: ({ getValue }) => (
      <span className="font-medium tabular-nums">{getValue()}</span>
    ),
  }),
  columnHelper.accessor("revenue", {
    header: "Revenue",
    meta: { align: "end" },
    enableGrouping: false,
    aggregationFn: "sum",
    cell: (info) => (
      <span className="tabular-nums">{money.format(info.getValue())}</span>
    ),
    aggregatedCell: ({ getValue }) => (
      <span className="font-medium tabular-nums">
        {money.format(getValue())}
      </span>
    ),
  }),
]);

// Sales grouped at run time: the Group by menu nests Region and Rep in the order checked,
// each group row opens on its toggle and sums its units and revenue.
function GroupByTable({
  defaultGrouping = [],
}: {
  // Column ids grouped on first render, outermost first, e.g. ["region"].
  defaultGrouping?: Array<"region" | "rep">;
}) {
  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: SALES,
      getRowId: (sale) => sale.id,
      initialState: { grouping: defaultGrouping },
    },
    () => null,
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTableGroupingMenu table={table} className="self-start" />
      <DataTable table={table} />
    </div>
  );
}

export { GroupByTable };
