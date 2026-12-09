"use client";

import * as React from "react";
import {
  createColumnHelper,
  globalFilteringFeature,
  tableFeatures,
  useTable,
  type FilterFn,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  DataTable,
  DataTableBody,
  DataTableHeader,
  DataTableRow,
} from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableResultStatus,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Order = {
  id: string;
  customer: string;
  stage: "Packing" | "On the road" | "Delivered";
  total: number;
};

const ORDERS: Order[] = [
  { id: "#1617", customer: "Ines Moreau", stage: "Packing", total: 128 },
  { id: "#1616", customer: "Tom Achebe", stage: "On the road", total: 264.5 },
  { id: "#1615", customer: "Priya Nair", stage: "On the road", total: 212 },
  { id: "#1614", customer: "Lena Fischer", stage: "Delivered", total: 39 },
  { id: "#1613", customer: "Omar Haddad", stage: "On the road", total: 87.25 },
  { id: "#1612", customer: "Grace Kim", stage: "Packing", total: 354 },
];

const VIEWS = {
  all: { label: "All orders", test: () => true },
  road: {
    label: "On the road",
    test: (o: Order) => o.stage === "On the road",
  },
  large: { label: "Over $200", test: (o: Order) => o.total > 200 },
} as const;
type View = keyof typeof VIEWS;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({
  ...dataTableMeta,
  ...filteringFeatures,
  globalFilteringFeature,
});

const columnHelper = createColumnHelper<typeof features, Order>();

const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Order" }),
  columnHelper.accessor("customer", { header: "Customer" }),
  columnHelper.accessor("stage", { header: "Stage" }),
  // Total reads from the right, its head and its cells alike.
  columnHelper.accessor("total", {
    header: "Total",
    cell: ({ getValue }) => money.format(getValue()),
    meta: { align: "end" },
  }),
]);

// The view is the table's global filter: a row matches when the view's test keeps it.
const viewFilter: FilterFn<typeof features, Order> = (
  row,
  _columnId,
  view: View,
) => VIEWS[view].test(row.original);

// The count read out once a view settles, worded as the header shows it.
function formatResults(count: number) {
  return `${count} of ${ORDERS.length}`;
}

// The ids of the rows the view holds back, drawn after its matches.
const HeldContext = React.createContext<ReadonlySet<string>>(new Set());

// A held row keeps its place and height, invisible and out of the accessibility tree.
function OrderRow({
  row,
  className,
  ...props
}: React.ComponentProps<typeof DataTableRow>) {
  const held = React.useContext(HeldContext).has(row.id);

  return (
    <DataTableRow
      row={row}
      aria-hidden={held || undefined}
      className={cn(held && "invisible", className)}
      {...props}
    />
  );
}

// A view never shrinks the panel: matches move to the top and the rest stay in
// place, invisible and out of the accessibility tree, holding the height.
function HeightKeepingFilterTable() {
  const id = React.useId();
  const [view, setView] = React.useState<View>("all");
  const table = useTable({
    features,
    columns,
    data: ORDERS,
    getRowId: (order) => order.id,
    state: { globalFilter: view },
    globalFilterFn: viewFilter,
  });
  const shown = table.getRowModel().rows;
  const matched = new Set(shown.map((row) => row.id));
  const held = table
    .getCoreRowModel()
    .rows.filter((row) => !matched.has(row.id));
  const heldIds = new Set(held.map((row) => row.id));

  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex items-center gap-2">
        <h3 id={`${id}-title`} className="text-sm font-medium">
          Order queue
        </h3>
        <span className="ms-auto text-sm text-muted-foreground tabular-nums">
          {shown.length} of {ORDERS.length}
        </span>
        <DataTableResultStatus table={table} formatResults={formatResults} />
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="sm" />}>
            <IconPlaceholder
              lucide="ListFilterIcon"
              hugeicons="FilterHorizontalIcon"
              phosphor="FunnelSimpleIcon"
              tabler="IconFilter"
              remixicon="RiFilter3Line"
              data-icon="inline-start"
            />
            <span className="sr-only">View,</span> {VIEWS[view].label}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuLabel>Show</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                value={view}
                onValueChange={(value) => setView(value as View)}
              >
                {Object.entries(VIEWS).map(([value, { label }]) => (
                  <DropdownMenuRadioItem key={value} value={value}>
                    {label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <HeldContext.Provider value={heldIds}>
        <DataTable
          table={table}
          frame={false}
          tableProps={{ "aria-labelledby": `${id}-title` }}
          rowComponent={OrderRow}
        >
          <DataTableHeader />
          <DataTableBody rows={[...shown, ...held]} />
        </DataTable>
      </HeldContext.Provider>
    </div>
  );
}

export { HeightKeepingFilterTable };
