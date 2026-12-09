"use client";

import * as React from "react";
import {
  columnFacetingFeature,
  columnFilteringFeature,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  Subscribe,
  type Column,
  type NoInfer,
  type Row,
  type RowData,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  asDataTableColumn,
  type DataTableColumn,
  type DataTableColumnMeta,
  type DataTableFilterColumnMeta,
  type DataTableFilterProps,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: filtering, plus the per-answer counts the toggles show.
const booleanFilterFeatures = {
  columnFilteringFeature,
  columnFacetingFeature,
  filteredRowModel: createFilteredRowModel(),
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
};

interface DataTableBooleanFilterProps<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
  TValue,
> extends Omit<React.ComponentProps<"div">, "children"> {
  column?: Column<TFeatures, TData, TValue>;
  // The question the answers reply to, shown before them and naming their group.
  title: string;
  trueLabel?: string;
  falseLabel?: string;
}

// A row passes when its value, read as true or false, is the chosen answer; used inline on
// the column, so it never claims a key in the table's shared `filterFns`.
function filterFn_boolean<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>, columnId: string, value: unknown): boolean {
  return (
    typeof value === "boolean" && Boolean(row.getValue(columnId)) === value
  );
}

// The filter state and the global filter: what the counts and the pressed answer follow.
function filtersOf(state: TableState<TableFeatures>) {
  return {
    columnFilters: state.columnFilters,
    globalFilter: state.globalFilter,
  };
}

// Rows per answer from the faceted unique values, or none when faceting is not registered;
// zero when other filters leave no rows, so the counts never vanish mid-filtering.
function countsOf<TData extends RowData, TValue>(
  column: DataTableColumn<TData, TValue>,
) {
  const facets = column.table.options.features.facetedUniqueValues
    ? column.getFacetedUniqueValues?.()
    : undefined;
  if (!facets) return undefined;
  const counts = { true: 0, false: 0 };
  for (const [value, count] of facets) {
    counts[value ? "true" : "false"] += count;
  }

  return counts;
}

// A true/false column's filter: All, the true answer or the false one, pressed in one group.
function DataTableBooleanFilter<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
  TValue,
>({
  column,
  title,
  trueLabel = "Yes",
  falseLabel = "No",
  className,
  ...props
}: DataTableBooleanFilterProps<TFeatures, TData, TValue>) {
  const labelId = React.useId();
  if (!column) return null;
  const booleanColumn = asDataTableColumn(column);

  return (
    <Subscribe source={booleanColumn.table.store} selector={filtersOf}>
      {() => {
        const chosen = booleanColumn.getFilterValue();
        const pressed = typeof chosen === "boolean" ? String(chosen) : "all";
        const counts = countsOf(booleanColumn);
        const answers = [
          { value: "all", label: "All", count: undefined },
          { value: "true", label: trueLabel, count: counts?.true },
          { value: "false", label: falseLabel, count: counts?.false },
        ];

        // Pressing the pressed answer again leaves the group empty, which is All.
        function choose(value: string[]) {
          const next = value[0];
          booleanColumn.setFilterValue(
            next === "true" ? true : next === "false" ? false : undefined,
          );
        }

        return (
          <div
            data-slot="data-table-boolean-filter"
            className={cn("flex items-center gap-2", className)}
            {...props}
          >
            <span id={labelId} className="text-sm text-muted-foreground">
              {title}
            </span>
            <ToggleGroup
              aria-labelledby={labelId}
              variant="outline"
              size="sm"
              spacing={0}
              value={[pressed]}
              onValueChange={choose}
            >
              {answers.map((answer) => (
                <ToggleGroupItem key={answer.value} value={answer.value}>
                  {answer.label}{" "}
                  {answer.count !== undefined && (
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {answer.count}
                    </span>
                  )}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
        );
      }}
    </Subscribe>
  );
}

// A true/false column's filter in one spread: the inline filter function and the meta the
// toolbar renders the control from. `meta` is typed by the column's meta, a table's own keys too.
function booleanFilter<
  TMeta extends DataTableColumnMeta | undefined = DataTableColumnMeta,
>({
  meta,
  label,
  trueLabel = "Yes",
  falseLabel = "No",
}: {
  meta?: NoInfer<NonNullable<TMeta>>;
  label: string;
  trueLabel?: string;
  falseLabel?: string;
}): {
  filterFn: typeof filterFn_boolean;
  meta: DataTableFilterColumnMeta<TMeta, "label" | "filter">;
} {
  function BooleanFilterControl<TData extends RowData>({
    column,
  }: DataTableFilterProps<TData>) {
    return (
      <DataTableBooleanFilter
        column={column}
        title={label}
        trueLabel={trueLabel}
        falseLabel={falseLabel}
      />
    );
  }

  return {
    filterFn: filterFn_boolean,
    meta: {
      ...(meta ?? ({} as NonNullable<TMeta>)),
      label,
      filter: { Component: BooleanFilterControl, label },
    },
  };
}

export {
  booleanFilterFeatures,
  filterFn_boolean,
  DataTableBooleanFilter,
  booleanFilter,
};
export type { DataTableBooleanFilterProps };
