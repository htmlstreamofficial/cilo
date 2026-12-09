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
  type RowData,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import {
  asDataTableColumn,
  filterFn_facets,
  getChosenFacets,
  getFacetCounts,
  type DataTableColumnOption,
  type DataTableColumnMeta,
  type DataTableFilterColumnMeta,
  type DataTableFilterProps,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: filtering, plus the per-column counts the options show.
const facetedFilterFeatures = {
  columnFilteringFeature,
  columnFacetingFeature,
  filteredRowModel: createFilteredRowModel(),
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
};

interface DataTableFacetedFilterProps<
  TFeatures extends DataTableRequires<
    "columnFilteringFeature" | "columnFacetingFeature"
  >,
  TData extends RowData,
  TValue,
> extends Omit<React.ComponentProps<typeof Button>, "children" | "title"> {
  column?: Column<TFeatures, TData, TValue>;
  title: string;
  options: DataTableColumnOption[];
}

// The filter state and the global filter: what the counts and the chosen values follow.
function filtersOf(state: TableState<TableFeatures>) {
  return {
    columnFilters: state.columnFilters,
    globalFilter: state.globalFilter,
  };
}

function DataTableFacetedFilter<
  TFeatures extends DataTableRequires<
    "columnFilteringFeature" | "columnFacetingFeature"
  >,
  TData extends RowData,
  TValue,
>({
  column,
  title,
  options,
  className,
  ...props
}: DataTableFacetedFilterProps<TFeatures, TData, TValue>) {
  if (!column) return null;
  const facetColumn = asDataTableColumn(column);

  return (
    <Subscribe source={facetColumn.table.store} selector={filtersOf}>
      {() => {
        const counts = getFacetCounts(facetColumn);
        const chosen = getChosenFacets(facetColumn.getFilterValue());

        function toggle(value: string) {
          const next = new Set(chosen);
          if (next.has(value)) next.delete(value);
          else next.add(value);
          facetColumn.setFilterValue(next.size ? [...next] : undefined);
        }

        return (
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  data-slot="data-table-faceted-filter"
                  variant="outline"
                  size="sm"
                  className={className}
                  {...props}
                />
              }
            >
              <IconPlaceholder
                lucide="CirclePlusIcon"
                tabler="IconCirclePlus"
                hugeicons="AddCircleIcon"
                phosphor="PlusCircleIcon"
                remixicon="RiAddCircleLine"
                data-icon="inline-start"
              />
              {title}
              {chosen.size > 0 && (
                <>
                  <span className="sr-only">, {chosen.size} selected</span>
                  <Separator orientation="vertical" className="mx-1 h-4" />
                  <Badge
                    variant="secondary"
                    className="lg:hidden"
                    aria-hidden="true"
                  >
                    {chosen.size}
                  </Badge>
                  <span className="hidden gap-1 lg:flex" aria-hidden="true">
                    {chosen.size > 2 ? (
                      <Badge variant="secondary">{chosen.size} selected</Badge>
                    ) : (
                      options
                        .filter((option) => chosen.has(option.value))
                        .map((option) => (
                          <Badge key={option.value} variant="secondary">
                            {option.label}
                          </Badge>
                        ))
                    )}
                  </span>
                </>
              )}
            </PopoverTrigger>
            <PopoverContent
              align="start"
              aria-label={title}
              className="w-52 p-0"
            >
              <Command>
                <CommandInput placeholder={title} aria-label={title} />
                <CommandList>
                  <CommandEmpty>No results found.</CommandEmpty>
                  <CommandGroup>
                    {options.map((option) => {
                      const checked = chosen.has(option.value);
                      const count = counts?.get(option.value);

                      return (
                        <CommandItem
                          key={option.value}
                          value={option.value}
                          keywords={[option.label]}
                          data-checked={checked}
                          aria-checked={checked}
                          onSelect={() => toggle(option.value)}
                        >
                          {option.icon}
                          <span className="flex-1">{option.label}</span>{" "}
                          {count !== undefined && (
                            <span className="font-mono text-xs text-muted-foreground tabular-nums">
                              {count}
                            </span>
                          )}
                        </CommandItem>
                      );
                    })}
                  </CommandGroup>
                  {chosen.size > 0 && (
                    <>
                      <CommandSeparator />
                      <CommandGroup>
                        <CommandItem
                          value="clear-filters"
                          className="justify-center"
                          onSelect={() => facetColumn.setFilterValue(undefined)}
                        >
                          Clear filters
                        </CommandItem>
                      </CommandGroup>
                    </>
                  )}
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        );
      }}
    </Subscribe>
  );
}

// A column's faceted filter in one spread: the inline filter function and the meta the
// toolbar renders the control from. `meta` is typed by the column's meta, a table's own keys too.
function facetedFilter<
  TMeta extends DataTableColumnMeta | undefined = DataTableColumnMeta,
>({
  meta,
  label,
  options,
}: {
  meta?: NoInfer<NonNullable<TMeta>>;
  label: string;
  options: DataTableColumnOption[];
}): {
  filterFn: typeof filterFn_facets;
  meta: DataTableFilterColumnMeta<TMeta, "label" | "filter">;
} {
  function FacetedFilterControl<TData extends RowData>({
    column,
  }: DataTableFilterProps<TData>) {
    return (
      <DataTableFacetedFilter column={column} title={label} options={options} />
    );
  }

  return {
    filterFn: filterFn_facets,
    meta: {
      ...(meta ?? ({} as NonNullable<TMeta>)),
      label,
      filter: { Component: FacetedFilterControl, label },
    },
  };
}

export { facetedFilterFeatures, DataTableFacetedFilter, facetedFilter };
export type { DataTableFacetedFilterProps };
