"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type HeaderContext,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Item = {
  name: string;
  onHand: number;
  unitCost: number;
  stockValue: number;
};

type Calc = "sum" | "avg" | "min" | "max";
type Choice = Calc | "none";
type ColumnId = "onHand" | "unitCost" | "stockValue";

type Column = {
  id: ColumnId;
  title: string;
  money: boolean;
  calcs: Calc[];
  // The calculation the footer opens with.
  initial: Choice;
};

// Money stays in integer cents and becomes dollars only when formatted.
const ITEMS: Item[] = [
  { name: "Oak shelf", onHand: 24, unitCost: 8500 },
  { name: "Steel bracket", onHand: 310, unitCost: 420 },
  { name: "Pine board", onHand: 140, unitCost: 1250 },
  { name: "Wall anchor", onHand: 980, unitCost: 35 },
  { name: "Hinge set", onHand: 75, unitCost: 680 },
  { name: "Glass panel", onHand: 18, unitCost: 6400 },
].map((item) => ({ ...item, stockValue: item.onHand * item.unitCost }));

// A sum of unit costs means nothing, so that column offers only Min and Max.
const COLUMNS: Column[] = [
  {
    id: "onHand",
    title: "On hand",
    money: false,
    calcs: ["sum", "avg", "min", "max"],
    initial: "none",
  },
  {
    id: "unitCost",
    title: "Unit cost",
    money: true,
    calcs: ["min", "max"],
    initial: "none",
  },
  {
    id: "stockValue",
    title: "Stock value",
    money: true,
    calcs: ["sum", "avg", "min", "max"],
    initial: "sum",
  },
];

const LABELS: Record<Calc, string> = {
  sum: "Sum",
  avg: "Average",
  min: "Min",
  max: "Max",
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const units = new Intl.NumberFormat("en-US");
const average = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

function aggregate(values: number[], how: Calc) {
  const sum = values.reduce((total, value) => total + value, 0);
  if (how === "sum") return sum;
  if (how === "avg") return sum / values.length;
  if (how === "min") return Math.min(...values);

  return Math.max(...values);
}

function calculate(rows: Item[], column: Column, how: Calc) {
  const values = rows.map((row) => row[column.id]);
  if (values.length === 0) return "No rows";
  const value = aggregate(values, how);

  if (column.money) return money.format(value / 100);
  return how === "avg" ? average.format(value) : units.format(value);
}

const features = tableFeatures({ ...dataTableMeta });

// What a footer reads, from any column's header context whatever its value type.
type ItemFooter = Pick<HeaderContext<typeof features, Item>, "table"> & {
  column: { id: string };
};

const columnHelper = createColumnHelper<typeof features, Item>();

// Calculations run over the rows the table shows, so the footer follows a filter.
function shownItems(table: ItemFooter["table"]) {
  return table.getRowModel().rows.map((row) => row.original);
}

function ItemCount({ table }: ItemFooter) {
  const count = table.getRowModel().rows.length;

  return `${count} ${count === 1 ? "item" : "items"}`;
}

// Each item previews its value, so the reader sees every candidate before
// picking one; the trigger's name ends with the column it calculates.
function CalculateMenu({ table, column: { id } }: ItemFooter) {
  const column = COLUMNS.find((each) => each.id === id)!;
  // A product would store the pick with the view.
  const [how, setHow] = React.useState<Choice>(column.initial);
  const rows = shownItems(table);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="sm" className="-me-2.5" />}
      >
        {how === "none"
          ? "Calculate"
          : `${LABELS[how]} ${calculate(rows, column, how)}`}{" "}
        <span className="sr-only">
          {how === "none" ? column.title : `of ${column.title}`}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{column.title}</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={how}
            onValueChange={(value) => setHow(value as Choice)}
          >
            {column.calcs.map((calc) => (
              <DropdownMenuRadioItem key={calc} value={calc} closeOnClick>
                {LABELS[calc]}{" "}
                <span className="ml-auto text-muted-foreground tabular-nums">
                  {calculate(rows, column, calc)}
                </span>
              </DropdownMenuRadioItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuRadioItem value="none" closeOnClick>
              None
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

const columns = columnHelper.columns([
  columnHelper.accessor("name", {
    header: "Item",
    cell: ({ getValue }) => <span className="font-medium">{getValue()}</span>,
    footer: ItemCount,
  }),
  ...COLUMNS.map((column) =>
    columnHelper.accessor((item) => item[column.id], {
      id: column.id,
      header: column.title,
      meta: { align: "end" },
      cell: ({ getValue }) =>
        column.money
          ? money.format(getValue() / 100)
          : units.format(getValue()),
      footer: CalculateMenu,
    }),
  ),
]);

// Each number column's footer is a Calculate menu over the rows the table shows.
function ColumnCalculationTable() {
  const table = useTable(
    {
      features,
      columns,
      data: ITEMS,
      getRowId: (item) => item.name,
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      caption="Stock on hand at the main warehouse."
    />
  );
}

export { ColumnCalculationTable };
