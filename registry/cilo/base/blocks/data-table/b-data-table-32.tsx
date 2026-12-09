"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const PRODUCTS = [
  {
    name: "Stoneware mug",
    sold: [184, 162, 201, 176, 190, 214, 198, 205, 188, 221, 240, 312],
  },
  {
    name: "Ramen bowl",
    sold: [71, 64, 80, 77, 69, 85, 90, 84, 79, 93, 101, 138],
  },
  {
    name: "Dinner plate",
    sold: [120, 131, 118, 142, 137, 129, 150, 146, 133, 158, 170, 204],
  },
  {
    name: "Espresso cup",
    sold: [96, 88, 102, 94, 99, 110, 104, 98, 107, 115, 122, 160],
  },
];

const CAPTION = "Units sold by month";

type Product = (typeof PRODUCTS)[number];

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Product>();

// Each product is its row's header, so a month read anywhere along the scroll
// still names its row.
const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Product",
    meta: { rowHeader: true },
  }),
  ...MONTHS.map((month, index) =>
    columnHelper.accessor((product) => product.sold[index], {
      id: month,
      header: month,
      meta: { align: "end" },
    }),
  ),
]);

// The component's scroller is the named, focusable region; the edge fade shows
// while columns lie past its inline end.
function useEdgeFade() {
  const frameRef = React.useRef<HTMLDivElement>(null);
  const [more, setMore] = React.useState(false);

  React.useEffect(() => {
    const region = frameRef.current?.querySelector<HTMLElement>(
      '[data-slot="table-container"]',
    );
    if (!region) return;

    const measure = () =>
      setMore(
        Math.abs(region.scrollLeft) + region.clientWidth <
          region.scrollWidth - 1,
      );
    measure();
    region.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      region.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return { frameRef, more };
}

// Nothing is dropped at a narrow width: the months scroll instead.
function ScrollRegionTable() {
  const { frameRef, more } = useEdgeFade();
  const table = useTable(
    { features, columns, data: PRODUCTS, getRowId: (product) => product.name },
    () => null,
  );

  return (
    <div ref={frameRef} className="relative w-full">
      <DataTable table={table} caption={CAPTION} scrollLabel={CAPTION} />
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-px end-px w-8 rounded-e-md from-background ltr:bg-linear-to-l rtl:bg-linear-to-r",
          !more && "hidden",
        )}
      />
    </div>
  );
}

export { ScrollRegionTable };
