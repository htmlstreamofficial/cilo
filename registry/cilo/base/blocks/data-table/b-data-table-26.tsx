"use client";

import * as React from "react";
import {
  columnOrderingFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
  type ColumnOrderState,
  type HeaderContext,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  dataTableMeta,
  getColumnMeta,
} from "@/components/ui/cilo/data-table/data-table-types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Order = {
  order: string;
  customer: string;
  status: string;
  total: string;
};

const ORDERS: Order[] = [
  { order: "#1617", customer: "Ines Moreau", status: "Paid", total: "$128.00" },
  {
    order: "#1616",
    customer: "Kiln & Co",
    status: "Refunded",
    total: "$864.00",
  },
  {
    order: "#1615",
    customer: "Priya Nair",
    status: "Pending",
    total: "$212.00",
  },
  { order: "#1614", customer: "Lena Fischer", status: "Paid", total: "$39.00" },
];

const TITLES: Record<string, string> = {
  order: "Order",
  customer: "Customer",
  status: "Status",
  total: "Total",
};

const features = tableFeatures({ ...dataTableMeta, columnOrderingFeature });

const columnHelper = createColumnHelper<typeof features, Order>();

type Reorder = {
  order: ColumnOrderState;
  triggers: React.RefObject<Map<string, HTMLButtonElement>>;
  move: (id: string, delta: -1 | 1) => void;
};

// The block's column order, its move and the triggers focus goes back to,
// for the menu in each head.
const ReorderContext = React.createContext<Reorder | null>(null);

// Each move names the neighbour the column lands beside, so it reads the same
// in either direction; a move off the edge is not offered.
function ColumnMenu<TValue>({
  column,
}: HeaderContext<typeof features, Order, TValue>) {
  const { order, triggers, move } = React.useContext(ReorderContext)!;
  const id = column.id;
  const end = getColumnMeta(column).align === "end";
  const i = order.indexOf(id);
  const before = order[i - 1];
  const after = order[i + 1];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            ref={(node) => {
              if (node) triggers.current.set(id, node);
              else triggers.current.delete(id);
            }}
            variant="ghost"
            size="sm"
            className={cn(end ? "-me-2.5" : "-ms-2.5")}
          />
        }
      >
        {TITLES[id]}
        <IconPlaceholder
          lucide="ChevronDownIcon"
          hugeicons="ArrowDown01Icon"
          phosphor="CaretDownIcon"
          tabler="IconChevronDown"
          remixicon="RiArrowDownSLine"
          data-icon="inline-end"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuGroup>
          {before && (
            <DropdownMenuItem onClick={() => move(id, -1)}>
              Move before {TITLES[before]}
            </DropdownMenuItem>
          )}
          {after && (
            <DropdownMenuItem onClick={() => move(id, 1)}>
              Move after {TITLES[after]}
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const columns = columnHelper.columns([
  columnHelper.accessor("order", { header: ColumnMenu }),
  columnHelper.accessor("customer", { header: ColumnMenu }),
  columnHelper.accessor("status", { header: ColumnMenu }),
  // Amounts align to the end, wherever their column moves.
  columnHelper.accessor("total", {
    meta: { align: "end" },
    header: ColumnMenu,
  }),
]);

function ColumnReorderTable() {
  const triggers = React.useRef(new Map<string, HTMLButtonElement>());
  const frame = React.useRef(0);
  const [columnOrder, setColumnOrder] = React.useState<ColumnOrderState>(
    Object.keys(TITLES),
  );
  const [status, setStatus] = React.useState("");

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      data: ORDERS,
      columns,
      state: { columnOrder },
      onColumnOrderChange: setColumnOrder,
    },
    () => null,
  );

  React.useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Reordering moves the focused header's node, which blurs its trigger; focus
  // goes back to it at the new place once the menu has closed.
  const move = (id: string, delta: -1 | 1) => {
    const from = columnOrder.indexOf(id);
    const to = from + delta;
    const next = [...columnOrder];
    next[from] = next[to]!;
    next[to] = id;
    setColumnOrder(next);
    setStatus(`${TITLES[id]} moved to column ${to + 1} of ${next.length}.`);

    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() =>
      triggers.current.get(id)?.focus(),
    );
  };

  return (
    <div className="flex w-full flex-col gap-2">
      <p role="status" className="sr-only">
        {status}
      </p>
      <ReorderContext.Provider value={{ order: columnOrder, triggers, move }}>
        <DataTable table={table} tableProps={{ "aria-label": "Orders" }} />
      </ReorderContext.Provider>
    </div>
  );
}

export { ColumnReorderTable };
