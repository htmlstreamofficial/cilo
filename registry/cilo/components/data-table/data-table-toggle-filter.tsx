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
  type RowData,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  asDataTableColumn,
  getChosenFacets,
  getFacetCounts,
  type DataTableColumnOption,
  type DataTableReactTable,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: filtering, plus the per-value counts the chips show.
const toggleFilterFeatures = {
  columnFilteringFeature,
  columnFacetingFeature,
  filteredRowModel: createFilteredRowModel(),
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
};

interface DataTableToggleFilterProps<
  TFeatures extends DataTableRequires<
    "columnFilteringFeature" | "columnFacetingFeature"
  >,
  TData extends RowData,
  TValue,
> extends Omit<
  React.ComponentProps<typeof ToggleGroup>,
  "value" | "defaultValue" | "onValueChange" | "multiple" | "children"
> {
  column?: Column<TFeatures, TData, TValue>;
  // The column's table as useTable gives it, a new object with new rows while the column stays
  // the same: given, a memoised filter (React.memo, the React Compiler) recounts them too.
  table?: DataTableReactTable<TFeatures, TData>;
  // The group's accessible name, e.g. "Filter by status".
  label: string;
  options: DataTableColumnOption[];
  allLabel?: string;
}

// The filter state and the global filter: what the counts and the pressed chip follow.
function filtersOf(state: TableState<TableFeatures>) {
  return {
    columnFilters: state.columnFilters,
    globalFilter: state.globalFilter,
  };
}

// One column's values as chips on a stock ToggleGroup, All first; a chip chooses its value alone,
// stored as the faceted filter stores it, a one-item list, and All as no filter.
function DataTableToggleFilter<
  TFeatures extends DataTableRequires<
    "columnFilteringFeature" | "columnFacetingFeature"
  >,
  TData extends RowData,
  TValue,
>({
  column,
  table,
  label,
  options,
  allLabel = "All",
  className,
  ...props
}: DataTableToggleFilterProps<TFeatures, TData, TValue>) {
  // All's toggle value: an id of React's own, not a value the column holds.
  const allValue = React.useId();
  if (!column) return null;
  const toggleColumn = asDataTableColumn(column);
  // The rows the counts come from, selected beside the filters: new rows change no state, so
  // only a new table, and the selector made from its rows, draws the chips again.
  const data = (table ?? toggleColumn.table).options.data;

  return (
    <Subscribe
      source={toggleColumn.table.store}
      selector={(state: TableState<TableFeatures>) => ({
        ...filtersOf(state),
        data,
      })}
    >
      {() => {
        const counts = getFacetCounts(toggleColumn);
        const chosen = getChosenFacets(toggleColumn.getFilterValue());
        // Every row at every depth, as the faceted unique values count them.
        const allCount = counts
          ? toggleColumn.getFacetedRowModel?.().flatRows.length
          : undefined;

        // Pressing the one pressed chip again empties the group: the choice stays as it is.
        function choose(value: string[]) {
          const next = value[0];
          if (next === undefined) return;
          toggleColumn.setFilterValue(next === allValue ? undefined : [next]);
        }

        // A chip pressed among several (the faceted filter's picks) narrows the choice to it;
        // it runs before the group's empty value, which choose ignores.
        function narrow(value: string, pressed: boolean) {
          if (!pressed && chosen.size > 1) toggleColumn.setFilterValue([value]);
        }

        return (
          <ToggleGroup
            aria-label={label}
            size="sm"
            value={chosen.size ? [...chosen] : [allValue]}
            onValueChange={choose}
            data-slot="data-table-toggle-filter"
            className={className}
            {...props}
          >
            <ToggleGroupItem value={allValue}>
              {allLabel}
              {allCount !== undefined && (
                <>
                  {" "}
                  <span className="text-muted-foreground tabular-nums">
                    {allCount}
                  </span>
                </>
              )}
            </ToggleGroupItem>
            {options.map((option) => (
              <ToggleGroupItem
                key={option.value}
                value={option.value}
                onPressedChange={(pressed) => narrow(option.value, pressed)}
              >
                {option.icon}
                {option.label}
                {counts && (
                  <>
                    {" "}
                    <span className="text-muted-foreground tabular-nums">
                      {counts.get(option.value) ?? 0}
                    </span>
                  </>
                )}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        );
      }}
    </Subscribe>
  );
}

export { toggleFilterFeatures, DataTableToggleFilter };
export type { DataTableToggleFilterProps };
