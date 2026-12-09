"use client";

import * as React from "react";
import {
  columnFacetingFeature,
  columnFilteringFeature,
  createFacetedMinMaxValues,
  createFacetedRowModel,
  createFilteredRowModel,
  Subscribe,
  type Column,
  type NoInfer,
  type Row,
  type RowData,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import {
  asDataTableColumn,
  type DataTableColumn,
  type DataTableColumnMeta,
  type DataTableFilterColumnMeta,
  type DataTableFilterProps,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: filtering, plus the column's own min and max for the scale.
const rangeFilterFeatures = {
  columnFilteringFeature,
  columnFacetingFeature,
  filteredRowModel: createFilteredRowModel(),
  facetedRowModel: createFacetedRowModel(),
  facetedMinMaxValues: createFacetedMinMaxValues(),
};

// A column's filter value: an inclusive [min, max], an undefined end left open.
type DataTableNumberRange = [number | undefined, number | undefined];

interface DataTableRangeFilterOptions {
  // The scale's ends; each one given wins over the column's faceted min or max.
  min?: number;
  max?: number;
  step?: number;
  // Number format of the trigger's badge and the slider's value text.
  format?: Intl.NumberFormatOptions;
  locale?: Intl.LocalesArgument;
}

interface DataTableRangeFilterProps<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
  TValue,
>
  extends
    DataTableRangeFilterOptions,
    Omit<React.ComponentProps<typeof Button>, "children" | "title"> {
  column?: Column<TFeatures, TData, TValue>;
  title: string;
}

function isEnd(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value);
}

function rangeOf(value: unknown): DataTableNumberRange {
  const [low, high] = Array.isArray(value) ? value : [];

  return [isEnd(low) ? low : undefined, isEnd(high) ? high : undefined];
}

function numberOf(value: unknown): number {
  if (typeof value === "number") return value;
  if (typeof value === "string" && value.trim() !== "") return Number(value);

  return Number.NaN;
}

// A row passes when its number lies inside the range, ends included; used inline on the
// column, so it never claims a key in the table's shared `filterFns`.
function filterFn_numberRange<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>, columnId: string, value: unknown): boolean {
  const [low, high] = rangeOf(value);
  const cell = numberOf(row.getValue(columnId));
  if (Number.isNaN(cell)) return false;

  return (
    (low === undefined || cell >= low) && (high === undefined || cell <= high)
  );
}

filterFn_numberRange.autoRemove = (value: unknown) => {
  const [low, high] = rangeOf(value);

  return low === undefined && high === undefined;
};

// The filter state and the global filter: what the faceted bounds and the set range follow.
function filtersOf(state: TableState<TableFeatures>) {
  return {
    columnFilters: state.columnFilters,
    globalFilter: state.globalFilter,
  };
}

// The scale: the given ends, else the column's faceted min and max, else 0 to 100,
// stretched over a set end that other filters left outside, so an edit never drops it.
function boundsOf<TData extends RowData, TValue>(
  column: DataTableColumn<TData, TValue>,
  min: number | undefined,
  max: number | undefined,
  [low, high]: DataTableNumberRange,
): [number, number] {
  const facets =
    typeof column.getFacetedMinMaxValues === "function"
      ? column.getFacetedMinMaxValues()
      : undefined;
  const lower = Math.min(min ?? facets?.[0] ?? 0, low ?? Infinity);
  const upper = Math.max(max ?? facets?.[1] ?? 100, high ?? -Infinity);

  return [lower, Math.max(upper, lower)];
}

// An end left where it was stays set; a moved one at the scale's edge opens.
function openEnds(
  [nextLow, nextHigh]: DataTableNumberRange,
  [low, high]: DataTableNumberRange,
  [lower, upper]: [number, number],
): DataTableNumberRange {
  return [
    nextLow === low || (nextLow !== undefined && nextLow > lower)
      ? nextLow
      : undefined,
    nextHigh === high || (nextHigh !== undefined && nextHigh < upper)
      ? nextHigh
      : undefined,
  ];
}

// The set range as the badge shows it and as the trigger's name reads it.
function describe(
  low: number | undefined,
  high: number | undefined,
  formatter: Intl.NumberFormat,
): [string, string] {
  if (low !== undefined && high !== undefined) {
    const [from, to] = [formatter.format(low), formatter.format(high)];

    return [`${from}–${to}`, `${from} to ${to}`];
  }
  if (low !== undefined) {
    const from = formatter.format(low);

    return [`≥ ${from}`, `at least ${from}`];
  }
  if (high !== undefined) {
    const to = formatter.format(high);

    return [`≤ ${to}`, `at most ${to}`];
  }

  return ["", ""];
}

function DataTableRangeFilter<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
  TValue,
>({
  column,
  title,
  min,
  max,
  step = 1,
  format,
  locale,
  className,
  ...props
}: DataTableRangeFilterProps<TFeatures, TData, TValue>) {
  const [open, setOpen] = React.useState(false);
  if (!column) return null;
  const rangeColumn = asDataTableColumn(column);

  return (
    <Subscribe source={rangeColumn.table.store} selector={filtersOf}>
      {() => {
        const [low, high] = rangeOf(rangeColumn.getFilterValue());
        const bounds = boundsOf(rangeColumn, min, max, [low, high]);
        const formatter = new Intl.NumberFormat(locale, format);
        const set = low !== undefined || high !== undefined;
        const [shown, spoken] = describe(low, high, formatter);

        // A moved end at the scale's edge is left open, and both open clear the filter.
        function apply([nextLow, nextHigh]: DataTableNumberRange) {
          const ends = openEnds([nextLow, nextHigh], [low, high], bounds);
          rangeColumn.setFilterValue(
            ends[0] === undefined && ends[1] === undefined ? undefined : ends,
          );
        }

        // Clear leaves with the popover, so focus returns to the trigger.
        function clear() {
          rangeColumn.setFilterValue(undefined);
          setOpen(false);
        }

        return (
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  data-slot="data-table-range-filter"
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
              {set && (
                <>
                  <span className="sr-only">, {spoken}</span>
                  <Separator orientation="vertical" className="mx-1 h-4" />
                  <Badge variant="secondary" aria-hidden="true">
                    {shown}
                  </Badge>
                </>
              )}
            </PopoverTrigger>
            <PopoverContent align="start">
              <RangeFields
                title={title}
                bounds={bounds}
                range={[low, high]}
                step={step}
                format={format}
                locale={locale}
                onApply={apply}
                onClear={clear}
              />
            </PopoverContent>
          </Popover>
        );
      }}
    </Subscribe>
  );
}

// The popover's body, mounted on open: the slider and the two boxes share one draft range,
// which reaches the column when a thumb is let go or a box is left or entered.
function RangeFields({
  title,
  bounds: [lower, upper],
  range,
  step,
  format,
  locale,
  onApply,
  onClear,
}: {
  title: string;
  bounds: [number, number];
  range: DataTableNumberRange;
  step: number;
  format?: Intl.NumberFormatOptions;
  locale?: Intl.LocalesArgument;
  onApply: (range: DataTableNumberRange) => void;
  onClear: () => void;
}) {
  const titleId = React.useId();
  const minId = React.useId();
  const maxId = React.useId();
  const [draft, setDraft] = React.useState<DataTableNumberRange>(range);
  const [texts, setTexts] = React.useState(() =>
    range.map((end) => (end === undefined ? "" : String(end))),
  );
  const low = draft[0] ?? lower;
  const high = draft[1] ?? upper;

  function show(next: DataTableNumberRange) {
    setDraft(next);
    setTexts(next.map((end) => (end === undefined ? "" : String(end))));
  }

  function slide(value: number | readonly number[]) {
    const [nextLow = lower, nextHigh = upper] = value as number[];
    show(openEnds([nextLow, nextHigh], draft, [lower, upper]));
  }

  // A cleared box opens its end; a number is clamped between the scale and the other end.
  function commit(index: 0 | 1) {
    const text = texts[index]!.trim();
    const typed = Number(text);
    const next: DataTableNumberRange = [...draft];
    if (text === "") next[index] = undefined;
    else if (Number.isFinite(typed)) {
      next[index] =
        index === 0
          ? Math.min(Math.max(typed, lower), high)
          : Math.max(Math.min(typed, upper), low);
    }

    show(next);
    onApply(next);
  }

  function boxProps(index: 0 | 1) {
    return {
      type: "number",
      inputMode: "decimal" as const,
      min: index === 0 ? lower : low,
      max: index === 0 ? high : upper,
      step,
      placeholder: String(index === 0 ? lower : upper),
      value: texts[index],
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
        const text = event.target.value;
        setTexts((current) =>
          index === 0 ? [text, current[1]!] : [current[0]!, text],
        );
      },
      onBlur: () => commit(index),
      onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") commit(index);
      },
    };
  }

  return (
    <>
      <PopoverHeader>
        <PopoverTitle id={titleId}>{title}</PopoverTitle>
      </PopoverHeader>
      <Slider
        aria-labelledby={titleId}
        value={[low, high]}
        onValueChange={slide}
        onValueCommitted={(value) => {
          const [nextLow = lower, nextHigh = upper] = value as number[];
          onApply([nextLow, nextHigh]);
        }}
        min={lower}
        max={upper}
        step={step}
        disabled={lower >= upper}
        format={format}
        locale={locale}
      />
      <div className="grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel htmlFor={minId}>Min</FieldLabel>
          <Input id={minId} {...boxProps(0)} />
        </Field>
        <Field>
          <FieldLabel htmlFor={maxId}>Max</FieldLabel>
          <Input id={maxId} {...boxProps(1)} />
        </Field>
      </div>
      <Button variant="outline" size="sm" onClick={onClear}>
        Clear
      </Button>
    </>
  );
}

// A column's range filter in one spread: the inline filter function and the meta the
// toolbar renders the control from. `meta` is typed by the column's meta, a table's own keys too.
function numberRangeFilter<
  TMeta extends DataTableColumnMeta | undefined = DataTableColumnMeta,
>({
  meta,
  label,
  ...options
}: DataTableRangeFilterOptions & {
  meta?: NoInfer<NonNullable<TMeta>>;
  label: string;
}): {
  filterFn: typeof filterFn_numberRange;
  meta: DataTableFilterColumnMeta<TMeta, "label" | "filter">;
} {
  function RangeFilterControl<TData extends RowData>({
    column,
  }: DataTableFilterProps<TData>) {
    return <DataTableRangeFilter column={column} title={label} {...options} />;
  }

  return {
    filterFn: filterFn_numberRange,
    meta: {
      ...(meta ?? ({} as NonNullable<TMeta>)),
      label,
      filter: { Component: RangeFilterControl, label },
    },
  };
}

export {
  rangeFilterFeatures,
  filterFn_numberRange,
  DataTableRangeFilter,
  numberRangeFilter,
};
export type {
  DataTableNumberRange,
  DataTableRangeFilterOptions,
  DataTableRangeFilterProps,
};
