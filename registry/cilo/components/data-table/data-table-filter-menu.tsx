"use client";

import * as React from "react";
import {
  columnFilteringFeature,
  createFilteredRowModel,
  type ColumnFiltersState,
  type NoInfer,
  type Row,
  type RowData,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  type DataTableReactTable,
  asDataTable,
  getColumnLabel,
  getColumnMeta,
  type DataTableColumn,
  type DataTableColumnMeta,
  type DataTableFilterColumnMeta,
  type DataTableColumnOption,
  type DataTableColumnVariant,
  type DataTableInstance,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: column filtering and the row model that applies the rules.
const advancedFilterFeatures = {
  columnFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
};

type DataTableAdvancedFilterVariant = DataTableColumnVariant;

type DataTableAdvancedFilterOperator =
  | "contains"
  | "notContains"
  | "eq"
  | "ne"
  | "lt"
  | "lte"
  | "gt"
  | "gte"
  | "between"
  | "isEmpty"
  | "isNotEmpty"
  | "anyOf"
  | "noneOf"
  | "isTrue"
  | "isFalse";

// Either end may be open; a date end is a "YYYY-MM-DD" day.
interface DataTableAdvancedFilterRange {
  from?: number | string;
  to?: number | string;
}

// One rule of the menu; a column's filter value is the list of its rules, all of which a
// row must pass. `id` orders the rules across columns.
interface DataTableAdvancedFilterRule {
  id: number;
  variant: DataTableAdvancedFilterVariant;
  operator: DataTableAdvancedFilterOperator;
  value?: string | number | string[] | DataTableAdvancedFilterRange;
}

// The column meta the menu reads besides `label`, now part of DataTableColumnMeta; a variant
// left out is inferred from the column's first value.
type DataTableFilterMenuMeta = Pick<DataTableColumnMeta, "variant" | "options">;

type ValueKind = "none" | "single" | "range" | "list";

const OPERATORS: Record<
  DataTableAdvancedFilterVariant,
  Array<{
    value: DataTableAdvancedFilterOperator;
    label: string;
    kind: ValueKind;
  }>
> = {
  text: [
    { value: "contains", label: "contains", kind: "single" },
    { value: "notContains", label: "does not contain", kind: "single" },
    { value: "eq", label: "is", kind: "single" },
    { value: "ne", label: "is not", kind: "single" },
    { value: "isEmpty", label: "is empty", kind: "none" },
    { value: "isNotEmpty", label: "is not empty", kind: "none" },
  ],
  number: [
    { value: "eq", label: "=", kind: "single" },
    { value: "ne", label: "≠", kind: "single" },
    { value: "lt", label: "<", kind: "single" },
    { value: "lte", label: "≤", kind: "single" },
    { value: "gt", label: ">", kind: "single" },
    { value: "gte", label: "≥", kind: "single" },
    { value: "between", label: "between", kind: "range" },
  ],
  date: [
    { value: "eq", label: "is", kind: "single" },
    { value: "lt", label: "is before", kind: "single" },
    { value: "gt", label: "is after", kind: "single" },
    { value: "between", label: "is between", kind: "range" },
  ],
  option: [
    { value: "anyOf", label: "is any of", kind: "list" },
    { value: "noneOf", label: "is none of", kind: "list" },
  ],
  boolean: [
    { value: "isTrue", label: "is true", kind: "none" },
    { value: "isFalse", label: "is false", kind: "none" },
  ],
};

function operatorOf(
  rule: Pick<DataTableAdvancedFilterRule, "variant" | "operator">,
) {
  return OPERATORS[rule.variant].find(
    (operator) => operator.value === rule.operator,
  );
}

// A rule as the menu writes it; a hand-typed or stale link may put anything in the state.
function isRule(value: unknown): value is DataTableAdvancedFilterRule {
  if (!value || typeof value !== "object") return false;
  const rule = value as Partial<DataTableAdvancedFilterRule>;

  return (
    typeof rule.id === "number" &&
    typeof rule.variant === "string" &&
    Object.hasOwn(OPERATORS, rule.variant) &&
    operatorOf(rule as DataTableAdvancedFilterRule) !== undefined
  );
}

// A column's rules out of its filter value; anything that is no list of rules holds none.
function rulesOf(value: unknown): DataTableAdvancedFilterRule[] {
  return Array.isArray(value) ? value.filter(isRule) : [];
}

// A date-only ISO string is a calendar day, so it is read in local time, not as UTC midnight.
const DAY_ONLY = /^(\d{4})-(\d{2})-(\d{2})$/;

// A date, timestamp or date string as a Date, or undefined for no valid date.
function dateOf(value: unknown): Date | undefined {
  let date: Date | undefined;
  if (value instanceof Date) date = value;
  else if (typeof value === "number") date = new Date(value);
  else if (typeof value === "string" && value !== "") {
    const day = DAY_ONLY.exec(value);
    if (day) {
      // Set after construction: the Date constructor reads a year below 100 as 19xx.
      date = new Date(2000, 0, 1);
      date.setFullYear(Number(day[1]), Number(day[2]) - 1, Number(day[3]));
    } else date = new Date(value);
  }

  return date && !Number.isNaN(date.getTime()) ? date : undefined;
}

// The local calendar day as one comparable number, or undefined for no valid date.
function dayOf(value: unknown): number | undefined {
  const date = dateOf(value);
  if (!date) return undefined;

  return date.getFullYear() * 10000 + date.getMonth() * 100 + date.getDate();
}

// The local calendar day as a date input writes it, "YYYY-MM-DD", or "" for no valid date.
function dayText(value: unknown) {
  const date = dateOf(value);
  if (!date) return "";
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${String(date.getFullYear()).padStart(4, "0")}-${month}-${day}`;
}

function numberOf(value: unknown): number | undefined {
  if (value === null || value === undefined || value === "") return undefined;
  const number = Number(value);

  return Number.isFinite(number) ? number : undefined;
}

// The comparable form of a value: a day for dates, a number for numbers.
function comparable(variant: DataTableAdvancedFilterVariant, value: unknown) {
  return variant === "date" ? dayOf(value) : numberOf(value);
}

function rangeOf(rule: DataTableAdvancedFilterRule) {
  const range = (rule.value ?? {}) as DataTableAdvancedFilterRange;

  return {
    from: comparable(rule.variant, range.from),
    to: comparable(rule.variant, range.to),
  };
}

// Whether a rule says enough to filter; one still being written lets every row through.
function isRuleComplete(rule: DataTableAdvancedFilterRule): boolean {
  const kind = operatorOf(rule)?.kind;
  if (kind === "none") return true;
  if (kind === "list") {
    return Array.isArray(rule.value) && rule.value.length > 0;
  }
  if (kind === "range") {
    const { from, to } = rangeOf(rule);

    return from !== undefined || to !== undefined;
  }
  if (kind !== "single") return false;
  if (rule.variant === "text") return String(rule.value ?? "").trim() !== "";

  return comparable(rule.variant, rule.value) !== undefined;
}

function textOf(value: unknown) {
  return value === null || value === undefined ? "" : String(value);
}

function passesText(cell: unknown, rule: DataTableAdvancedFilterRule) {
  const text = textOf(cell).trim().toLowerCase();
  const query = textOf(rule.value).trim().toLowerCase();
  switch (rule.operator) {
    case "contains":
      return text.includes(query);
    case "notContains":
      return !text.includes(query);
    case "eq":
      return text === query;
    case "ne":
      return text !== query;
    case "isEmpty":
      return text === "";
    case "isNotEmpty":
      return text !== "";
    default:
      return true;
  }
}

// Numbers and dates compare the same way once both sides are comparable numbers.
function passesOrdered(cell: unknown, rule: DataTableAdvancedFilterRule) {
  const value = comparable(rule.variant, cell);
  if (value === undefined) return rule.operator === "ne";
  if (rule.operator === "between") {
    const { from, to } = rangeOf(rule);

    return (
      (from === undefined || value >= from) && (to === undefined || value <= to)
    );
  }
  const target = comparable(rule.variant, rule.value)!;
  switch (rule.operator) {
    case "eq":
      return value === target;
    case "ne":
      return value !== target;
    case "lt":
      return value < target;
    case "lte":
      return value <= target;
    case "gt":
      return value > target;
    case "gte":
      return value >= target;
    default:
      return true;
  }
}

function passesOption(cell: unknown, rule: DataTableAdvancedFilterRule) {
  const chosen = new Set(rule.value as string[]);
  const values = (Array.isArray(cell) ? cell : [cell]).map(textOf);
  const any = values.some((value) => chosen.has(value));

  return rule.operator === "noneOf" ? !any : any;
}

// Whether one cell value passes one complete rule.
function passesRule(cell: unknown, rule: DataTableAdvancedFilterRule): boolean {
  switch (rule.variant) {
    case "text":
      return passesText(cell, rule);
    case "number":
    case "date":
      return passesOrdered(cell, rule);
    case "option":
      return passesOption(cell, rule);
    case "boolean":
      return rule.operator === "isFalse" ? !cell : Boolean(cell);
  }
}

// A row passes when its value passes every complete rule of the column. Used inline on
// the column, so it claims no key in the table's shared `filterFns`.
function filterFn_advanced<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(row: Row<TFeatures, TData>, columnId: string, rules?: unknown): boolean {
  const cell = row.getValue(columnId);

  return rulesOf(rules)
    .filter(isRuleComplete)
    .every((rule) => passesRule(cell, rule));
}

// A rule still being written stays in the state, so the menu keeps showing it.
filterFn_advanced.autoRemove = (rules?: DataTableAdvancedFilterRule[]) =>
  !Array.isArray(rules) || rules.length === 0;

// The table filters by the complete rules alone, and a part asking whether a filter is set
// reads the resolved value, as TanStack does: a rule still being written is no filter.
filterFn_advanced.resolveFilterValue = (rules: unknown) =>
  rulesOf(rules).filter(isRuleComplete);

// A column the menu can filter in one spread: the inline filter function and the meta it
// reads. `variant` and `options` left out keep the meta's; the variant is inferred after that.
function advancedFilter<
  TMeta extends DataTableColumnMeta | undefined = DataTableColumnMeta,
>({
  meta,
  label,
  variant,
  options,
}: {
  meta?: NoInfer<NonNullable<TMeta>>;
  label: string;
  variant?: DataTableAdvancedFilterVariant;
  options?: DataTableColumnOption[];
}): {
  filterFn: typeof filterFn_advanced;
  meta: DataTableFilterColumnMeta<TMeta, "label" | "variant" | "options">;
} {
  const own = meta ?? ({} as NonNullable<TMeta>);
  const choices = options ?? own.options;

  return {
    filterFn: filterFn_advanced,
    meta: {
      ...own,
      label,
      variant: variant ?? own.variant ?? (choices ? "option" : undefined),
      options: choices,
    },
  };
}

function getFilterMenuMeta<TData extends RowData, TValue>(
  column: DataTableColumn<TData, TValue>,
): DataTableFilterMenuMeta {
  return getColumnMeta(column);
}

// The column's variant: its meta, else the type of the first value its rows hold.
function variantOf<TData extends RowData, TValue>(
  table: DataTableInstance<TData>,
  column: DataTableColumn<TData, TValue>,
): DataTableAdvancedFilterVariant {
  const meta = getFilterMenuMeta(column);
  if (meta.variant) return meta.variant;
  if (meta.options) return "option";
  for (const row of table.getCoreRowModel().rows) {
    const value: unknown = row.getValue(column.id);
    if (value === null || value === undefined) continue;
    if (typeof value === "number") return "number";
    if (typeof value === "boolean") return "boolean";
    if (value instanceof Date) return "date";

    return "text";
  }

  return "text";
}

// The columns the menu offers: those filtered by filterFn_advanced.
function menuColumns<TData extends RowData>(table: DataTableInstance<TData>) {
  return table
    .getAllLeafColumns()
    .filter(
      (column) =>
        column.columnDef.filterFn === filterFn_advanced &&
        column.getCanFilter(),
    );
}

interface Entry {
  columnId: string;
  rule: DataTableAdvancedFilterRule;
}

// Every rule the menu holds, in the order they were added.
function entriesOf(filters: ColumnFiltersState, ids: Set<string>): Entry[] {
  return filters
    .filter((filter) => ids.has(filter.id))
    .flatMap((filter) =>
      rulesOf(filter.value).map((rule) => ({
        columnId: filter.id,
        rule,
      })),
    )
    .sort((a, b) => a.rule.id - b.rule.id);
}

// The menu's rules written back as one value per column; other filters are kept as they are.
function withEntries(
  filters: ColumnFiltersState,
  ids: Set<string>,
  entries: Entry[],
): ColumnFiltersState {
  const grouped = new Map<string, DataTableAdvancedFilterRule[]>();
  for (const { columnId, rule } of entries) {
    grouped.set(columnId, [...(grouped.get(columnId) ?? []), rule]);
  }

  return [
    ...filters.filter((filter) => !ids.has(filter.id)),
    ...[...grouped].map(([id, value]) => ({ id, value })),
  ];
}

function filtersOf(state: TableState<TableFeatures>): ColumnFiltersState {
  return (state as { columnFilters?: ColumnFiltersState }).columnFilters ?? [];
}

interface DataTableFilterMenuProps<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
> extends Omit<
  React.ComponentProps<typeof PopoverTrigger>,
  "title" | "className" | "children" | "render"
> {
  table: DataTableReactTable<TFeatures, TData>;
  // The trigger's text.
  title?: string;
  align?: "start" | "center" | "end";
  className?: string;
}

// An advanced filter list: rules of column, operator and value, all of which a row must
// pass, kept in the table's column filters so the toolbar's Reset clears them too.
function DataTableFilterMenu<
  TFeatures extends DataTableRequires<"columnFilteringFeature">,
  TData extends RowData,
>({
  table: source,
  title = "Filter",
  align = "start",
  className,
  ...props
}: DataTableFilterMenuProps<TFeatures, TData>) {
  const table = asDataTable(source);
  const list = React.useRef<HTMLDivElement>(null);
  const addButton = React.useRef<HTMLButtonElement>(null);
  // Where focus goes once the next render lands: a rule's first control, or Add filter. Each
  // request is a new object, answered once: an effect run again (a shown Activity) skips it.
  const [focusRequest, setFocusRequest] = React.useState<{ target: string }>();
  const answered = React.useRef<{ target: string }>(undefined);

  React.useEffect(() => {
    if (!focusRequest || focusRequest === answered.current) return;
    answered.current = focusRequest;
    const { target } = focusRequest;
    const element =
      target === "add"
        ? addButton.current
        : list.current?.querySelector<HTMLElement>(
            `[data-rule="${target}"] button, [data-rule="${target}"] input`,
          );
    element?.focus();
  }, [focusRequest]);

  return (
    <table.Subscribe selector={filtersOf}>
      {(filters) => {
        const columns = menuColumns(table);
        const ids = new Set(columns.map((column) => column.id));
        const entries = entriesOf(filters, ids);
        const active = entries.filter((entry) =>
          isRuleComplete(entry.rule),
        ).length;

        function write(next: Entry[]) {
          table.setColumnFilters((current) => withEntries(current, ids, next));
        }

        function newRule(column: DataTableColumn<TData>, id: number) {
          const variant = variantOf(table, column);

          return { id, variant, operator: OPERATORS[variant][0]!.value };
        }

        function add() {
          const column = columns[0];
          if (!column) return;
          const id = Math.max(0, ...entries.map((entry) => entry.rule.id)) + 1;
          write([
            ...entries,
            { columnId: column.id, rule: newRule(column, id) },
          ]);
          setFocusRequest({ target: String(entries.length) });
        }

        // By position, so rules a caller gave the same id stay apart.
        function update(index: number, next: Entry) {
          write(entries.map((entry, at) => (at === index ? next : entry)));
        }

        // Focus moves to the rule that takes the removed one's place, else Add filter.
        function remove(index: number) {
          const next = entries.filter((_, at) => at !== index);
          write(next);
          const neighbour = index < next.length ? index : next.length - 1;
          setFocusRequest({
            target: neighbour >= 0 ? String(neighbour) : "add",
          });
        }

        function reset() {
          write([]);
          setFocusRequest({ target: "add" });
        }

        return (
          <Popover>
            <PopoverTrigger
              render={<Button variant="outline" size="sm" />}
              data-slot="data-table-filter-menu"
              className={className}
              {...props}
            >
              <IconPlaceholder
                lucide="ListFilterIcon"
                hugeicons="FilterHorizontalIcon"
                phosphor="FunnelSimpleIcon"
                tabler="IconFilter"
                remixicon="RiFilter3Line"
                data-icon="inline-start"
              />
              {title}
              {active > 0 && (
                <>
                  <span className="sr-only">, {active} active</span>
                  <Badge variant="secondary" aria-hidden="true">
                    {active}
                  </Badge>
                </>
              )}
            </PopoverTrigger>
            <PopoverContent
              align={align}
              className="w-auto max-w-(--available-width)"
            >
              <PopoverHeader>
                <PopoverTitle>
                  {entries.length > 0 ? "Filters" : "No filters applied"}
                </PopoverTitle>
                {entries.length === 0 && (
                  <PopoverDescription>
                    Add filters to refine the rows.
                  </PopoverDescription>
                )}
              </PopoverHeader>
              {entries.length > 0 && (
                <div ref={list} className="flex flex-col gap-2">
                  {entries.map((entry, index) => (
                    <FilterRule
                      key={`${entry.rule.id}:${index}`}
                      table={table}
                      columns={columns}
                      entry={entry}
                      index={index}
                      onColumnChange={(columnId) => {
                        const column = table.getColumn(columnId);
                        if (!column) return;
                        update(index, {
                          columnId,
                          rule: newRule(column, entry.rule.id),
                        });
                      }}
                      onRuleChange={(rule) =>
                        update(index, {
                          columnId: entry.columnId,
                          rule,
                        })
                      }
                      onRemove={() => remove(index)}
                    />
                  ))}
                </div>
              )}
              <div className="flex items-center gap-2">
                <Button
                  ref={addButton}
                  size="sm"
                  disabled={columns.length === 0}
                  onClick={add}
                >
                  <IconPlaceholder
                    lucide="PlusIcon"
                    hugeicons="PlusSignIcon"
                    phosphor="PlusIcon"
                    tabler="IconPlus"
                    remixicon="RiAddLine"
                    data-icon="inline-start"
                  />
                  Add filter
                </Button>
                {entries.length > 0 && (
                  <Button variant="outline" size="sm" onClick={reset}>
                    Reset filters
                  </Button>
                )}
              </div>
            </PopoverContent>
          </Popover>
        );
      }}
    </table.Subscribe>
  );
}

function FilterRule<TData extends RowData>({
  table,
  columns,
  entry,
  index,
  onColumnChange,
  onRuleChange,
  onRemove,
}: {
  table: DataTableInstance<TData>;
  columns: DataTableColumn<TData>[];
  entry: Entry;
  index: number;
  onColumnChange: (columnId: string) => void;
  onRuleChange: (rule: DataTableAdvancedFilterRule) => void;
  onRemove: () => void;
}) {
  const { rule } = entry;
  const column = table.getColumn(entry.columnId);
  const name = `Filter ${index + 1}`;
  const columnItems = columns.map((each) => ({
    value: each.id,
    label: getColumnLabel(each),
  }));
  const operators = OPERATORS[rule.variant];
  const kind = operatorOf(rule)?.kind ?? "none";

  // A value carries over to the next operator only when it takes the same shape.
  function changeOperator(operator: DataTableAdvancedFilterOperator) {
    const next = operators.find((each) => each.value === operator);
    onRuleChange({
      ...rule,
      operator,
      value: next?.kind === kind ? rule.value : undefined,
    });
  }

  return (
    <div
      role="group"
      aria-label={name}
      data-rule={index}
      className="flex flex-wrap items-center gap-2"
    >
      <span className="w-12 text-sm text-muted-foreground">
        {index === 0 ? "Where" : "and"}
      </span>
      <Select
        items={columnItems}
        value={entry.columnId}
        onValueChange={(value) => value && onColumnChange(value)}
      >
        <SelectTrigger size="sm" className="w-36" aria-label="Column">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {columnItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select
        items={operators}
        value={rule.operator}
        onValueChange={(value) => value && changeOperator(value)}
      >
        <SelectTrigger size="sm" className="w-36" aria-label="Operator">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {operators.map((operator) => (
              <SelectItem key={operator.value} value={operator.value}>
                {operator.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {column && kind !== "none" && (
        <RuleValue
          rule={rule}
          kind={kind}
          options={getFilterMenuMeta(column).options ?? []}
          onChange={(value) => onRuleChange({ ...rule, value })}
        />
      )}
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={`Remove ${name.toLowerCase()}`}
        onClick={onRemove}
      >
        <IconPlaceholder
          lucide="Trash2Icon"
          hugeicons="Delete02Icon"
          phosphor="TrashIcon"
          tabler="IconTrash"
          remixicon="RiDeleteBinLine"
        />
      </Button>
    </div>
  );
}

// A date rule's value as its local day. A number stays a number: against a string React
// compares text and rewrites the input mid-typing ("1280.0" to "1280", "-0" to "0").
function inputValue(variant: DataTableAdvancedFilterVariant, value: unknown) {
  if (value === undefined || value === null) return "";
  if (variant === "date") return dayText(value);

  return typeof value === "number" ? value : String(value);
}

function RuleValue({
  rule,
  kind,
  options,
  onChange,
}: {
  rule: DataTableAdvancedFilterRule;
  kind: ValueKind;
  options: DataTableColumnOption[];
  onChange: (value: DataTableAdvancedFilterRule["value"]) => void;
}) {
  const type =
    rule.variant === "number"
      ? "number"
      : rule.variant === "date"
        ? "date"
        : "text";

  function read(text: string) {
    if (text === "") return undefined;

    return rule.variant === "number" ? Number(text) : text;
  }

  if (kind === "list") {
    const chosen = Array.isArray(rule.value) ? rule.value : [];

    return (
      <Select
        multiple
        items={options}
        value={chosen}
        onValueChange={(next: string[]) =>
          onChange(
            options
              .filter((option) => next.includes(option.value))
              .map((option) => option.value),
          )
        }
      >
        <SelectTrigger size="sm" className="w-44" aria-label="Values">
          <SelectValue placeholder="Select options">
            {(selected: string[]) => (
              <span className="truncate">
                {options
                  .filter((option) => selected.includes(option.value))
                  .map((option) => option.label)
                  .join(", ")}
              </span>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.icon}
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    );
  }

  if (kind === "range") {
    const range = (rule.value ?? {}) as DataTableAdvancedFilterRange;

    return (
      <div className="flex items-center gap-2">
        <Input
          type={type}
          aria-label="From"
          placeholder="Min"
          value={inputValue(rule.variant, range.from)}
          onChange={(event) =>
            onChange({ ...range, from: read(event.target.value) })
          }
          className="h-8 w-32"
        />
        <span className="text-sm text-muted-foreground">and</span>
        <Input
          type={type}
          aria-label="To"
          placeholder="Max"
          value={inputValue(rule.variant, range.to)}
          onChange={(event) =>
            onChange({ ...range, to: read(event.target.value) })
          }
          className="h-8 w-32"
        />
      </div>
    );
  }

  return (
    <Input
      type={type}
      aria-label="Value"
      placeholder="Value"
      value={inputValue(rule.variant, rule.value)}
      onChange={(event) => onChange(read(event.target.value))}
      className="h-8 w-44"
    />
  );
}

export {
  advancedFilterFeatures,
  isRuleComplete,
  passesRule,
  filterFn_advanced,
  advancedFilter,
  DataTableFilterMenu,
};

export type {
  DataTableAdvancedFilterVariant,
  DataTableAdvancedFilterOperator,
  DataTableAdvancedFilterRange,
  DataTableAdvancedFilterRule,
  DataTableFilterMenuMeta,
  DataTableFilterMenuProps,
};
