import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

// The four slices the URL holds: page, sort order, column filters and the global search.
export interface DataTableUrlState {
  pagination: PaginationState;
  sorting: SortingState;
  columnFilters: ColumnFiltersState;
  globalFilter: string;
}

// Query parameter names; the filter prefix is joined to a column id, e.g. "f.status".
export interface DataTableUrlKeys {
  page: string;
  perPage: string;
  sort: string;
  globalFilter: string;
  filterPrefix: string;
}

export interface DataTableUrlFormat {
  keys?: Partial<DataTableUrlKeys>;
  // What a URL without the parameter means; a default value is never written.
  defaults?: { pageSize?: number; sorting?: SortingState };
  // Column ids a sort or filter may name; any other one in the URL is dropped.
  columns?: readonly string[];
  // Page sizes perPage may take; any other one reads as the default.
  pageSizes?: readonly number[];
}

export type DataTableSearchInput =
  string | URLSearchParams | Record<string, string | string[] | undefined>;

const KEYS: DataTableUrlKeys = {
  page: "page",
  perPage: "perPage",
  sort: "sort",
  globalFilter: "q",
  filterPrefix: "f.",
};

// TanStack's own default page size.
const PAGE_SIZE = 10;

function keysOf(format: DataTableUrlFormat): DataTableUrlKeys {
  return { ...KEYS, ...format.keys };
}

function paramsOf(search: DataTableSearchInput): URLSearchParams {
  if (typeof search === "string" || search instanceof URLSearchParams) {
    return new URLSearchParams(search);
  }
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(search)) {
    for (const one of Array.isArray(value) ? value : [value]) {
      if (one !== undefined) params.append(key, one);
    }
  }

  return params;
}

function allowed(format: DataTableUrlFormat, id: string): boolean {
  return !format.columns || format.columns.includes(id);
}

// Plain decimal digits only: Number() would also read "1e3", "0x10" and " 2 ", and round
// a number past 2^53.
function positive(raw: string | null): number | undefined {
  if (raw === null || !/^[1-9]\d*$/.test(raw)) return undefined;
  const value = Number(raw);

  return Number.isSafeInteger(value) ? value : undefined;
}

// "name.asc,amount.desc": the last dot splits id from direction, so an id may hold dots.
function parseSort(raw: string, format: DataTableUrlFormat): SortingState {
  const sorting: SortingState = [];
  for (const part of raw.split(",")) {
    const dot = part.lastIndexOf(".");
    const id = part.slice(0, dot);
    const direction = part.slice(dot + 1);
    if (dot <= 0 || (direction !== "asc" && direction !== "desc")) continue;
    if (!allowed(format, id) || sorting.some((sort) => sort.id === id)) {
      continue;
    }
    sorting.push({ id, desc: direction === "desc" });
  }

  return sorting;
}

function writeSort(sorting: SortingState): string {
  return sorting
    .map((sort) => `${sort.id}.${sort.desc ? "desc" : "asc"}`)
    .join(",");
}

const pad = (value: number) => String(value).padStart(2, "0");

// A Date at local midnight is a calendar day, written "2026-01-03" as the date filter
// reads it; any other Date keeps its ISO time.
function dateReplacer(this: unknown, key: string, value: unknown): unknown {
  const raw = (this as Record<string, unknown>)[key];
  if (!(raw instanceof Date) || Number.isNaN(raw.getTime())) return value;
  const midnight =
    raw.getHours() +
    raw.getMinutes() +
    raw.getSeconds() +
    raw.getMilliseconds();

  return midnight === 0
    ? `${raw.getFullYear()}-${pad(raw.getMonth() + 1)}-${pad(raw.getDate())}`
    : raw.toISOString();
}

function parseJson(raw: string): { value: unknown } | undefined {
  try {
    return { value: JSON.parse(raw) as unknown };
  } catch {
    return undefined;
  }
}

// A string is written as typed unless it would read back as JSON ("42", "true"); every
// other value is JSON, so arrays, ranges, booleans and objects round-trip.
export function encodeDataTableFilter(value: unknown): string {
  if (typeof value === "string" && !parseJson(value)) return value;

  return JSON.stringify(value, dateReplacer);
}

export function decodeDataTableFilter(raw: string): unknown {
  const parsed = parseJson(raw);

  return parsed ? parsed.value : raw;
}

// The table state a query string describes; pure, so a Server Component can read the
// page it fetches from its searchParams.
export function readDataTableUrlState(
  search: DataTableSearchInput,
  format: DataTableUrlFormat = {},
): DataTableUrlState {
  const params = paramsOf(search);
  const keys = keysOf(format);
  const defaultSize = format.defaults?.pageSize ?? PAGE_SIZE;
  const size = positive(params.get(keys.perPage));
  const pageSize =
    size !== undefined && (!format.pageSizes || format.pageSizes.includes(size))
      ? size
      : defaultSize;
  const page = positive(params.get(keys.page)) ?? 1;
  const sort = params.get(keys.sort);
  const columnFilters: ColumnFiltersState = [];
  for (const [key, raw] of params) {
    if (!key.startsWith(keys.filterPrefix)) continue;
    const id = key.slice(keys.filterPrefix.length);
    if (!id || !allowed(format, id)) continue;
    if (columnFilters.some((filter) => filter.id === id)) continue;
    columnFilters.push({ id, value: decodeDataTableFilter(raw) });
  }

  return {
    pagination: { pageIndex: page - 1, pageSize },
    sorting:
      sort === null
        ? (format.defaults?.sorting ?? [])
        : parseSort(sort, format),
    columnFilters,
    globalFilter: params.get(keys.globalFilter) ?? "",
  };
}

// The query string for a state, "?…" or "" when nothing is left: parameters this format
// does not own are kept in place, its own are dropped and written again when not default.
export function writeDataTableUrlState(
  state: DataTableUrlState,
  search: DataTableSearchInput = "",
  format: DataTableUrlFormat = {},
): string {
  const params = paramsOf(search);
  const keys = keysOf(format);
  for (const key of Array.from(params.keys())) {
    const owned =
      key === keys.page ||
      key === keys.perPage ||
      key === keys.sort ||
      key === keys.globalFilter ||
      key.startsWith(keys.filterPrefix);
    if (owned) params.delete(key);
  }
  if (state.globalFilter) params.set(keys.globalFilter, state.globalFilter);
  for (const filter of state.columnFilters) {
    if (filter.value === undefined) continue;
    params.set(
      `${keys.filterPrefix}${filter.id}`,
      encodeDataTableFilter(filter.value),
    );
  }
  // An empty sort is written as "sort=" when the default sorts, so clearing it sticks.
  const sort = writeSort(state.sorting);
  if (sort !== writeSort(format.defaults?.sorting ?? [])) {
    params.set(keys.sort, sort);
  }
  const { pageIndex, pageSize } = state.pagination;
  if (pageIndex > 0) params.set(keys.page, String(pageIndex + 1));
  if (pageSize !== (format.defaults?.pageSize ?? PAGE_SIZE)) {
    params.set(keys.perPage, String(pageSize));
  }
  const query = params.toString();

  return query ? `?${query}` : "";
}
