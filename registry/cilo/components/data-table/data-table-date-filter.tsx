"use client";

import * as React from "react";
import {
  columnFilteringFeature,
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
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import {
  asDataTableColumn,
  getColumnLabel,
  type DataTableColumnMeta,
  type DataTableFilterColumnMeta,
  type DataTableFilterProps,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: column filtering and the row model that applies it.
const dateFilterFeatures = {
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
};

// A column's filter value: either end may be open; both empty removes the filter.
interface DataTableDateRangeFilterValue {
  from?: Date | string | number;
  to?: Date | string | number;
}

// A date-only ISO string is a calendar day, so it is read in local time, not as UTC midnight.
const DAY_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

function toDate(value: unknown): Date | undefined {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : value;
  }
  if (typeof value === "string") {
    const day = DAY_ONLY.exec(value);
    if (!day) {
      const date = new Date(value);

      return Number.isNaN(date.getTime()) ? undefined : date;
    }
    // Set after construction: the Date constructor reads a year below 100 as 19xx.
    const date = new Date(2000, 0, 1);
    date.setFullYear(Number(day[1]), Number(day[2]) - 1, Number(day[3]));

    return Number.isNaN(date.getTime()) ? undefined : date;
  }
  if (typeof value === "number") {
    const date = new Date(value);

    return Number.isNaN(date.getTime()) ? undefined : date;
  }

  return undefined;
}

// The local calendar day as one comparable number, so the range is inclusive by day.
function dayOf(value: unknown): number | undefined {
  const date = toDate(value);

  return date
    ? date.getFullYear() * 10000 + date.getMonth() * 100 + date.getDate()
    : undefined;
}

// A row passes when its date falls in [from, to] by day; a row without a valid date never
// does. Used inline on the column, so it claims no key in the table's shared `filterFns`.
function filterFn_dateRange<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(
  row: Row<TFeatures, TData>,
  columnId: string,
  value?: DataTableDateRangeFilterValue,
): boolean {
  const day = dayOf(row.getValue(columnId));
  if (day === undefined) return false;
  const from = dayOf(value?.from);
  const to = dayOf(value?.to);

  return (from === undefined || day >= from) && (to === undefined || day <= to);
}

filterFn_dateRange.autoRemove = (value?: DataTableDateRangeFilterValue) =>
  dayOf(value?.from) === undefined && dayOf(value?.to) === undefined;

interface DataTableDateFilterProps<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
  TValue,
> extends Omit<React.ComponentProps<typeof Button>, "children" | "title"> {
  column?: Column<TFeatures, TData, TValue>;
  // The trigger's text, the column's label by default.
  title?: string;
  // The locale the chosen range is written in, the reader's by default; a table rendered
  // on the server passes one, since the server's own locale may not be the reader's.
  locale?: string;
  // The month the Calendar opens on with no range chosen: the column's earliest date by
  // default, so the days its rows hold are in view rather than today's.
  defaultMonth?: Date;
}

// The earliest valid date a column holds across every row, before any filter.
function earliestDate(
  rows: ReadonlyArray<{ getValue: (columnId: string) => unknown }>,
  columnId: string,
): Date | undefined {
  let earliest: Date | undefined;
  for (const row of rows) {
    const date = toDate(row.getValue(columnId));
    if (date && (!earliest || date < earliest)) earliest = date;
  }

  return earliest;
}

function filtersOf(state: TableState<TableFeatures>) {
  return { columnFilters: state.columnFilters };
}

// Node's ICU writes thin and narrow no-break spaces (U+2009, U+202F) in dates where browsers
// write plain ones; plain on both sides, a range rendered on the server hydrates unchanged.
function plainSpaces(text: string) {
  return text.replace(/[\u2009\u202F]/g, " ");
}

// The chosen range as the trigger shows it, e.g. "Jan 3 – 9, 2026".
function formatRange(
  format: Intl.DateTimeFormat,
  from: Date | undefined,
  to: Date | undefined,
) {
  if (from && to) return plainSpaces(format.formatRange(from, to));
  if (from) return `From ${plainSpaces(format.format(from))}`;
  if (to) return `Until ${plainSpaces(format.format(to))}`;

  return undefined;
}

// A date-range filter for one column: a Calendar in range mode in a dialog named by the
// label, two months side by side from md, and Clear, which closes it and returns focus.
function DataTableDateFilter<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
  TValue,
>({
  column,
  title,
  locale,
  defaultMonth,
  className,
  ...props
}: DataTableDateFilterProps<TFeatures, TData, TValue>) {
  const isMobile = useIsMobile();
  const [open, setOpen] = React.useState(false);
  const format = React.useMemo(
    () =>
      new Intl.DateTimeFormat(locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    [locale],
  );

  if (!column) return null;
  const dateColumn = asDataTableColumn(column);
  const label = title ?? getColumnLabel(dateColumn);

  return (
    <Subscribe source={dateColumn.table.store} selector={filtersOf}>
      {() => {
        const value = dateColumn.getFilterValue() as
          DataTableDateRangeFilterValue | undefined;
        const from = toDate(value?.from);
        const to = toDate(value?.to);
        const chosen = formatRange(format, from, to);

        return (
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  data-slot="data-table-date-filter"
                  variant="outline"
                  size="sm"
                  className={className}
                  {...props}
                />
              }
            >
              <IconPlaceholder
                lucide="CalendarIcon"
                hugeicons="Calendar01Icon"
                phosphor="CalendarIcon"
                tabler="IconCalendar"
                remixicon="RiCalendarLine"
                data-icon="inline-start"
              />
              {label}
              {chosen && (
                <>
                  <Separator orientation="vertical" className="mx-1 h-4" />
                  <span className="font-normal">{chosen}</span>
                </>
              )}
            </PopoverTrigger>
            <PopoverContent
              align="start"
              aria-label={label}
              className="w-auto p-0"
            >
              <Calendar
                mode="range"
                defaultMonth={
                  from ??
                  to ??
                  defaultMonth ??
                  (open
                    ? earliestDate(
                        dateColumn.table.getCoreRowModel().rows,
                        dateColumn.id,
                      )
                    : undefined)
                }
                selected={from || to ? { from, to } : undefined}
                onSelect={(range) =>
                  dateColumn.setFilterValue(
                    range?.from || range?.to
                      ? { from: range.from, to: range.to }
                      : undefined,
                  )
                }
                numberOfMonths={isMobile ? 1 : 2}
              />
              <Separator />
              <div className="flex justify-end p-2">
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={!chosen}
                  onClick={() => {
                    dateColumn.setFilterValue(undefined);
                    setOpen(false);
                  }}
                >
                  Clear
                </Button>
              </div>
            </PopoverContent>
          </Popover>
        );
      }}
    </Subscribe>
  );
}

// A column's date-range filter in one spread: the inline filter function and the meta the
// toolbar renders the control from. `meta` is typed by the column's meta, a table's own keys too.
function dateRangeFilter<
  TMeta extends DataTableColumnMeta | undefined = DataTableColumnMeta,
>({
  meta,
  label,
  locale,
  defaultMonth,
}: {
  meta?: NoInfer<NonNullable<TMeta>>;
  label: string;
  locale?: string;
  defaultMonth?: Date;
}): {
  filterFn: typeof filterFn_dateRange;
  meta: DataTableFilterColumnMeta<TMeta, "label" | "filter">;
} {
  function DateFilterControl<TData extends RowData>({
    column,
  }: DataTableFilterProps<TData>) {
    return (
      <DataTableDateFilter
        column={column}
        title={label}
        locale={locale}
        defaultMonth={defaultMonth}
      />
    );
  }

  return {
    filterFn: filterFn_dateRange,
    meta: {
      ...(meta ?? ({} as NonNullable<TMeta>)),
      label,
      filter: { Component: DateFilterControl, label },
    },
  };
}

export {
  dateFilterFeatures,
  filterFn_dateRange,
  DataTableDateFilter,
  dateRangeFilter,
};
export type { DataTableDateRangeFilterValue, DataTableDateFilterProps };
