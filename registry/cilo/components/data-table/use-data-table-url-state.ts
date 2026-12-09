import * as React from "react";
import {
  functionalUpdate,
  type ColumnFiltersState,
  type OnChangeFn,
  type PaginationState,
  type SortingState,
  type Updater,
} from "@tanstack/react-table";

import {
  readDataTableUrlState,
  writeDataTableUrlState,
  type DataTableUrlFormat,
  type DataTableUrlState,
} from "@/lib/cilo/data-table/data-table-url-state";

interface DataTableUrlStateBaseOptions extends DataTableUrlFormat {
  // "push" gives every change its own history entry; "replace" keeps one.
  history?: "replace" | "push";
  // How long typed text, the search or an edit to a set filter (a range dragged) waits.
  debounce?: number;
  // A new sort or filter goes back to the first page; TanStack's own reset is turned off,
  // so a URL's page survives the first render and the back button.
  resetPageOnChange?: boolean;
}

export type DataTableUrlStateOptions = DataTableUrlStateBaseOptions &
  (
    | {
        // The query string to read instead of window.location.search, and on the server:
        // pass useSearchParams().toString() in Next.js so the first render matches.
        search?: string;
        navigate?: undefined;
      }
    | {
        search: string;
        // Writes the absolute href through a router instead of the history API, e.g. (href,
        // history) => router[history](href, { scroll: false }): Server Components run again.
        navigate: (href: string, history: "replace" | "push") => void;
      }
  );

// Spread into useTable; a table holding more state merges it: state: { ...url.state, … }.
export interface DataTableUrlStateResult {
  state: DataTableUrlState;
  onPaginationChange: OnChangeFn<PaginationState>;
  onSortingChange: OnChangeFn<SortingState>;
  onColumnFiltersChange: OnChangeFn<ColumnFiltersState>;
  onGlobalFilterChange: OnChangeFn<string>;
  autoResetPageIndex?: boolean;
}

const DEBOUNCE = 300;

// Every hook on the page hears every write; history.pushState itself fires no event.
const listeners = new Set<() => void>();

// The last href a hook sent through a router, while the address bar still shows the URL it
// left: the next write builds on it, so a second table keeps the first one's change.
let routed: { href: string; from: string } | null = null;

// Each hook's own popstate handler, so one unmounting leaves the others' in place.
function subscribe(listener: () => void) {
  const popped = () => {
    routed = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("popstate", popped);

  return () => {
    listeners.delete(listener);
    window.removeEventListener("popstate", popped);
  };
}

// The URL the page is being routed to, or once the address bar moved (the router landed,
// a link went elsewhere) the URL it is on.
function currentHref(): string {
  if (routed?.from !== window.location.href) routed = null;

  return routed?.href ?? window.location.href;
}

// Typed or dragged values wait: a string, or a new value for a filter already set (a range,
// a rule's text); adding any other filter or removing one is written at once.
function editedFilters(before: ColumnFiltersState, after: ColumnFiltersState) {
  const changed = after.filter(
    (filter) =>
      !before.some(
        (old) => old.id === filter.id && Object.is(old.value, filter.value),
      ),
  );
  const removed = before.some(
    (old) => !after.some((filter) => filter.id === old.id),
  );

  return (
    !removed &&
    changed.length > 0 &&
    changed.every(
      (filter) =>
        typeof filter.value === "string" ||
        before.some((old) => old.id === filter.id),
    )
  );
}

function plain(value: unknown): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    Object.getPrototypeOf(value) === Object.prototype
  );
}

// Equal as data: a Date, an undefined or a dropped entry is not what the URL reads back.
function same(held: unknown, read: unknown): boolean {
  if (Object.is(held, read)) return true;
  if (Array.isArray(held)) {
    return (
      Array.isArray(read) &&
      held.length === read.length &&
      held.every((one, index) => same(one, read[index]))
    );
  }
  if (!plain(held) || !plain(read)) return false;
  const keys = Object.keys(held);

  return (
    keys.length === Object.keys(read).length &&
    keys.every((key) => key in read && same(held[key], read[key]))
  );
}

// The object the table already holds when the URL reads back the same value: a new one
// makes TanStack sort or filter again, which resets the page.
function keep<T>(held: T | undefined, read: T): T {
  return held !== undefined && same(held, read) ? held : read;
}

// History's own state is passed on, so a router that keeps its data there keeps it; Next.js'
// "__NA" mark is left out, or its patched history skips the write and useSearchParams lags.
function historyState(): unknown {
  const current: unknown = window.history.state;
  if (current === null || typeof current !== "object") return current;
  const next: Record<string, unknown> = { ...current };
  delete next.__NA;

  return next;
}

// Keeps a table's pagination, sorting, column filters and global search in the query string,
// read on load and on the back button, written with the history API or a router's navigate.
export function useDataTableUrlState(
  options: DataTableUrlStateOptions = {},
): DataTableUrlStateResult {
  const {
    history = "replace",
    navigate,
    debounce = DEBOUNCE,
    search: given,
    resetPageOnChange = true,
    keys,
    defaults,
    columns,
    pageSizes,
  } = options;
  const formatKey = JSON.stringify({ keys, defaults, columns, pageSizes });
  // The format as data: an inline options object must not re-read the URL every render.
  const format = React.useMemo(
    () => JSON.parse(formatKey) as DataTableUrlFormat,
    [formatKey],
  );
  const search = React.useSyncExternalStore(
    subscribe,
    () => given ?? window.location.search,
    () => given ?? "",
  );
  const read = React.useMemo(
    () => readDataTableUrlState(search, format),
    [search, format],
  );
  // A change shows at once and holds until the URL catches up, or a new URL replaces it;
  // then it is kept, so the slices the URL brings back equal stay the objects it held.
  const [local, setLocal] = React.useState<{
    draft: DataTableUrlState | null;
    kept: DataTableUrlState | null;
  }>({ draft: null, kept: null });
  const { kept } = local;
  // A slice keeps its object while its value holds: on a new one TanStack sorts and filters
  // again and resets the page, so another table's or the app's parameter must not make one.
  const { pageIndex, pageSize } = read.pagination;
  const sortingKey = JSON.stringify(read.sorting);
  const filtersKey = JSON.stringify(read.columnFilters);
  const pagination = React.useMemo(
    () => keep(kept?.pagination, { pageIndex, pageSize }),
    [kept, pageIndex, pageSize],
  );
  const sorting = React.useMemo(
    () => keep(kept?.sorting, JSON.parse(sortingKey) as SortingState),
    [kept, sortingKey],
  );
  const columnFilters = React.useMemo(
    () =>
      keep(kept?.columnFilters, JSON.parse(filtersKey) as ColumnFiltersState),
    [kept, filtersKey],
  );
  const { globalFilter } = read;
  const fromUrl = React.useMemo<DataTableUrlState>(
    () => ({ pagination, sorting, columnFilters, globalFilter }),
    [pagination, sorting, columnFilters, globalFilter],
  );

  // What this table owns of the URL: another table's or the app's parameters leave it be.
  const own = React.useMemo(
    () => writeDataTableUrlState(fromUrl, "", format),
    [fromUrl, format],
  );

  const state = local.draft ?? fromUrl;

  const stateRef = React.useRef(state);
  // Changes made before the next render build on each other, not on the rendered state.
  const pendingRef = React.useRef<DataTableUrlState | null>(null);
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const configRef = React.useRef({ history, navigate, debounce, format });
  React.useLayoutEffect(() => {
    stateRef.current = state;
    pendingRef.current = null;
    configRef.current = { history, navigate, debounce, format };
  });
  React.useEffect(() => () => clearTimeout(timerRef.current), []);

  // What this table wrote and has not seen come back, oldest first: a router answers later,
  // so a URL it sent earlier must not drop a newer change still on its way or being typed.
  const sentRef = React.useRef<string[]>([]);
  // What it stopped waiting for on a return to the URL shown: a router that lands every
  // navigation still brings them back, after newer text or changes.
  const leftRef = React.useRef<string[]>([]);
  const seenRef = React.useRef(own);
  React.useLayoutEffect(() => {
    if (seenRef.current === own) return;
    seenRef.current = own;
    const sent = sentRef.current;
    const left = leftRef.current;
    const settle = () =>
      setLocal((local) =>
        local.draft ? { draft: null, kept: local.draft } : local,
      );
    const at = sent.indexOf(own);
    if (at === -1) {
      // One it stopped waiting for, landing late: newer text or changes stay. Idle, it may as
      // well be a link to that URL, so the table follows it like any other.
      const late = left.indexOf(own);
      if (late !== -1) {
        left.splice(late, 1);
        if (sent.length > 0 || timerRef.current !== undefined) return;
      } else {
        left.length = 0;
      }
      // Someone else's URL (the back button, a link): it replaces whatever was pending.
      sent.length = 0;
      routed = null;
      clearTimeout(timerRef.current);
      timerRef.current = undefined;
      settle();
      return;
    }
    sent.splice(0, at + 1);
    if (sent.length === 0 && timerRef.current === undefined) {
      left.length = 0;
      settle();
    }
  }, [own]);

  const write = React.useCallback(() => {
    clearTimeout(timerRef.current);
    timerRef.current = undefined;
    const next = pendingRef.current ?? stateRef.current;
    const { history: mode, navigate: go, format: current } = configRef.current;
    const base = currentHref();
    const url = new URL(base);
    url.search = writeDataTableUrlState(next, url.search, current);
    if (url.href === base) return;
    // As the table will read it back: a value the URL cannot hold reads as its default.
    const own = writeDataTableUrlState(
      readDataTableUrlState(url.search, current),
      "",
      current,
    );
    // Back to the URL shown: a router may fold the navigations on the way into this one,
    // so nothing sent before it is waited for, but it is known if it lands after all.
    if (own === seenRef.current) {
      if (go && sentRef.current.length > 0) {
        leftRef.current.push(...sentRef.current, own);
      }
      sentRef.current = [];
    } else {
      sentRef.current.push(own);
    }
    // The router's navigation brings the new search back through the search option; the
    // href is absolute, so a router never adds its base path to it again.
    if (go) {
      routed = { href: url.href, from: window.location.href };
      go(url.href, mode);
      return;
    }
    const method = mode === "push" ? "pushState" : "replaceState";
    window.history[method](historyState(), "", url.href);
    for (const listener of listeners) listener();
  }, []);

  const change = React.useCallback(
    (update: (current: DataTableUrlState) => DataTableUrlState) => {
      const current = pendingRef.current ?? stateRef.current;
      const next = update(current);
      pendingRef.current = next;
      setLocal((local) => ({ draft: next, kept: local.kept }));
      const typed =
        (next.globalFilter !== current.globalFilter &&
          next.globalFilter !== "") ||
        editedFilters(current.columnFilters, next.columnFilters);
      const wait = configRef.current.debounce;
      if (typed && wait > 0) {
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(write, wait);
      } else {
        write();
      }
    },
    [write],
  );

  const firstPage = React.useCallback(
    (pagination: PaginationState): PaginationState =>
      resetPageOnChange && pagination.pageIndex !== 0
        ? { ...pagination, pageIndex: 0 }
        : pagination,
    [resetPageOnChange],
  );

  const onPaginationChange = React.useCallback(
    (updater: Updater<PaginationState>) =>
      change((current) => ({
        ...current,
        pagination: functionalUpdate(updater, current.pagination),
      })),
    [change],
  );
  const onSortingChange = React.useCallback(
    (updater: Updater<SortingState>) =>
      change((current) => ({
        ...current,
        sorting: functionalUpdate(updater, current.sorting),
        pagination: firstPage(current.pagination),
      })),
    [change, firstPage],
  );
  const onColumnFiltersChange = React.useCallback(
    (updater: Updater<ColumnFiltersState>) =>
      change((current) => ({
        ...current,
        columnFilters: functionalUpdate(updater, current.columnFilters),
        pagination: firstPage(current.pagination),
      })),
    [change, firstPage],
  );
  const onGlobalFilterChange = React.useCallback(
    (updater: Updater<string>) =>
      change((current) => ({
        ...current,
        globalFilter: functionalUpdate(updater, current.globalFilter) ?? "",
        pagination: firstPage(current.pagination),
      })),
    [change, firstPage],
  );

  return {
    state,
    onPaginationChange,
    onSortingChange,
    onColumnFiltersChange,
    onGlobalFilterChange,
    ...(resetPageOnChange ? { autoResetPageIndex: false } : {}),
  };
}
