"use client";

import * as React from "react";
import { useVirtualizer, type Virtualizer } from "@tanstack/react-virtual";

import {
  DataTableBody,
  DataTablePinnedRows,
  hasSubRowContent,
  useDataTableContext,
  type DataTableContextValue,
  type DataTableSlots,
} from "@/components/ui/cilo/data-table/data-table";
import { withoutCellState } from "@/components/ui/cilo/data-table/data-table-types";

interface DataTableVirtualBodyProps {
  // A row's height before it is drawn: exact for fixed rows, a guess with `measure`.
  estimateSize: (index: number) => number;
  // Rows drawn beyond each edge of the visible ones.
  overscan?: number;
  // Measures every drawn row, with its sub-row, for rows whose heights differ.
  measure?: boolean;
}

type ScrollVirtualizer = Virtualizer<HTMLElement, Element>;

// A row of the table the body is in, as its context gives it.
type BodyRow = ReturnType<
  DataTableContextValue["table"]["getRowModel"]
>["rows"][number];

// The slices the row model is built from: neither a resize drag nor a selection redraws it.
function rowModelState<TState extends object>(state: TState) {
  const slices: Partial<TState> = withoutCellState(state);
  delete (slices as { columnResizing?: unknown }).columnResizing;
  delete (slices as { rowSelection?: unknown }).rowSelection;

  return slices;
}

// Spans every visible column; without column visibility, every column.
function leafCount(table: DataTableContextValue["table"]) {
  const visible: string = "getVisibleLeafColumns";

  return visible in table
    ? table.getVisibleLeafColumns().length
    : table.getAllLeafColumns().length;
}

// How many rows sit in the bodies pinned around the virtual one.
interface PinnedCounts {
  top: number;
  bottom: number;
}

// How many detail rows renderSubRow draws above each centre row, and at the end under all
// of them; null without renderSubRow.
function detailsBefore(rows: BodyRow[], slots: DataTableSlots) {
  if (!slots.renderSubRow) return null;
  const before = [0];
  rows.forEach((row, index) => {
    before.push(before[index]! + (hasSubRowContent(row, slots) ? 1 : 0));
  });

  return before;
}

// Draws only the rows in view: the rest are two spacer rows of their total height, so the
// table keeps its own layout and its sticky header. Pinned rows keep their own bodies.
function DataTableVirtualBody(props: DataTableVirtualBodyProps) {
  const { table, slots } = useDataTableContext();
  const pinning: string = "getTopRows";

  return (
    <table.Subscribe selector={rowModelState}>
      {() => {
        if (!(pinning in table)) {
          const rows = table.getRowModel().rows;

          return (
            <VirtualRows
              {...props}
              rows={rows}
              details={detailsBefore(rows, slots)}
              pinned={{ top: 0, bottom: 0 }}
              columns={leafCount(table)}
            />
          );
        }
        const rows = table.getCenterRows();

        return (
          <>
            <DataTablePinnedRows position="top" />
            <VirtualRows
              {...props}
              rows={rows}
              details={detailsBefore(rows, slots)}
              pinned={{
                top: table.getTopRows().length,
                bottom: table.getBottomRows().length,
              }}
              columns={leafCount(table)}
            />
            <DataTablePinnedRows position="bottom" />
          </>
        );
      }}
    </table.Subscribe>
  );
}

function VirtualRows({
  rows,
  details,
  pinned,
  columns,
  estimateSize,
  overscan = 10,
  measure = false,
}: DataTableVirtualBodyProps & {
  rows: BodyRow[];
  details: number[] | null;
  pinned: PinnedCounts;
  columns: number;
}) {
  const { tableElement, revealRow } = useDataTableContext();
  const anchorRef = React.useRef<HTMLTableSectionElement>(null);
  const [scrollMargin, setScrollMargin] = React.useState(0);
  const getItemKey = React.useCallback(
    (index: number) => rows[index]?.id ?? index,
    [rows],
  );

  // The stock table container scrolls; the virtualizer finds it once the table is mounted.
  const virtualizer = useVirtualizer({
    count: rows.length,
    estimateSize,
    overscan,
    getItemKey,
    scrollMargin,
    getScrollElement: () => tableElement?.parentElement ?? null,
  });

  useScrollMargin(anchorRef, tableElement, pinned.top > 0, setScrollMargin);

  // A row focus follows into the centre, e.g. one just unpinned, is scrolled into the window.
  React.useLayoutEffect(() => {
    revealRow.current = (rowId) => {
      const index = rows.findIndex((row) => row.id === rowId);
      if (index === -1) return false;
      virtualizer.scrollToIndex(index);

      return true;
    };

    return () => {
      revealRow.current = null;
    };
  }, [revealRow, rows, virtualizer]);

  const items = virtualizer.getVirtualItems();
  const first = items[0];
  const last = items[items.length - 1];
  const before = first ? first.start - scrollMargin : 0;
  const after =
    virtualizer.getTotalSize() - (last ? last.end - scrollMargin : 0);
  const start = first?.index ?? 0;
  const end = last ? last.index + 1 : 0;
  // A container not laid out yet (server render, hidden tab) shows no rows, not "No results."
  const unmeasured = rows.length > 0 && items.length === 0;
  // Every row pinned: the pinned bodies show them, and the empty row would be wrong.
  const allPinned = rows.length === 0 && pinned.top + pinned.bottom > 0;
  const empty = rows.length === 0 && !allPinned;
  // The centre's rows drawn or not, detail rows and the empty row included, and those above
  // the first one drawn.
  const centre = rows.length + (details?.[rows.length] ?? 0) + (empty ? 1 : 0);
  const above = start + (details?.[start] ?? 0);

  useRowIndexes(tableElement, centre, above);
  useRowMeasurer(measure, tableElement, virtualizer, rows, start, end);

  // A scroll that keeps the same window redraws the spacers only; the body still follows
  // the context, so new columns or slots reach its rows.
  const body = React.useMemo(
    () =>
      unmeasured || allPinned ? null : (
        <DataTableBody rows={rows.slice(start, end)} />
      ),
    [unmeasured, allPinned, rows, start, end],
  );

  return (
    <>
      <Spacer ref={anchorRef} edge="before" size={before} columns={columns} />
      {body}
      <Spacer edge="after" size={after} columns={columns} />
    </>
  );
}

// A body of one empty row standing in for the rows not drawn on one side.
function Spacer({
  ref,
  edge,
  size,
  columns,
}: {
  ref?: React.Ref<HTMLTableSectionElement>;
  edge: "before" | "after";
  size: number;
  columns: number;
}) {
  return (
    <tbody ref={ref} aria-hidden="true" data-virtual-spacer={edge}>
      <tr>
        <td
          colSpan={Math.max(1, columns)}
          style={{ "--dt-virtual-size": `${size}px` } as React.CSSProperties}
          className="h-(--dt-virtual-size) p-0"
        />
      </tr>
    </tbody>
  );
}

// Rows start below the header and the rows pinned to the top, which the virtualizer counts
// as its scroll margin.
function useScrollMargin(
  anchorRef: React.RefObject<HTMLTableSectionElement | null>,
  tableElement: HTMLTableElement | null,
  pinnedTop: boolean,
  setScrollMargin: (margin: number) => void,
) {
  React.useLayoutEffect(() => {
    const anchor = anchorRef.current;
    if (!anchor) return;
    const read = () => setScrollMargin(anchor.offsetTop);
    read();
    const above = tableElement?.querySelectorAll(
      ":scope > thead, :scope > tbody[data-pinned=top]",
    );
    if (!above?.length || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(read);
    above.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [anchorRef, tableElement, pinnedTop, setScrollMargin]);
}

// The drawn rows of this table's own bodies, detail rows and the empty row included, never
// a nested table's; `section` narrows them to the centre body or to one pinned body.
function drawnRows(tableElement: HTMLTableElement, section = "") {
  return Array.from(
    tableElement.querySelectorAll<HTMLTableRowElement>(
      `:scope > tbody:not([data-virtual-spacer])${section} > tr`,
    ),
  );
}

const CENTER = ":not([data-pinned])";

// Writes an attribute only when its value changes: a scroll step touches the rows that came
// into view, not every drawn one.
function writeAttribute(element: Element, name: string, value: string) {
  if (element.getAttribute(name) !== value) element.setAttribute(name, value);
}

// A screen reader hears the whole table's size and each drawn row's place in it: the header,
// the top pinned rows, the centre's, the bottom pinned ones, then a DataTableFooter's.
function useRowIndexes(
  tableElement: HTMLTableElement | null,
  centre: number,
  above: number,
) {
  React.useLayoutEffect(() => {
    if (!tableElement) return;
    let index = 0;
    const place = (tr: HTMLTableRowElement) => {
      index += 1;
      writeAttribute(tr, "aria-rowindex", String(index));
    };
    Array.from(tableElement.tHead?.rows ?? []).forEach(place);
    drawnRows(tableElement, "[data-pinned=top]").forEach(place);
    const top = index;
    index = top + above;
    drawnRows(tableElement, CENTER).forEach(place);
    index = top + centre;
    drawnRows(tableElement, "[data-pinned=bottom]").forEach(place);
    Array.from(tableElement.tFoot?.rows ?? []).forEach(place);
    writeAttribute(tableElement, "aria-rowcount", String(index));
  });
  // Without the virtual body the rows that stay, a header's and a footer's, lose their
  // places too: a body drawing every row needs none.
  React.useLayoutEffect(() => {
    return () => {
      if (!tableElement) return;
      tableElement.removeAttribute("aria-rowcount");
      for (const tr of Array.from(tableElement.rows)) {
        tr.removeAttribute("aria-rowindex");
      }
    };
  }, [tableElement]);
}

// Each drawn row's height, its sub-row's added, goes to the virtualizer once the browser
// has laid it out; a ResizeObserver reports it outside React's commit.
function useRowMeasurer(
  enabled: boolean,
  tableElement: HTMLTableElement | null,
  virtualizer: ScrollVirtualizer,
  rows: BodyRow[],
  start: number,
  end: number,
) {
  const indexes = React.useRef(new Map<string, number>());
  const [observer, setObserver] = React.useState<ResizeObserver | null>(null);

  React.useEffect(() => {
    if (!enabled || !tableElement || typeof ResizeObserver === "undefined") {
      return;
    }
    const next = new ResizeObserver(() => {
      const sizes = new Map<string, number>();
      for (const tr of drawnRows(tableElement, CENTER)) {
        const id = tr.getAttribute("data-row-id");
        if (id !== null) sizes.set(id, (sizes.get(id) ?? 0) + tr.offsetHeight);
      }
      sizes.forEach((size, id) => {
        const index = indexes.current.get(id);
        if (index !== undefined && size > 0) {
          virtualizer.resizeItem(index, size);
        }
      });
    });
    setObserver(next);

    return () => {
      next.disconnect();
      setObserver(null);
    };
  }, [enabled, tableElement, virtualizer]);

  React.useLayoutEffect(() => {
    if (!observer || !tableElement) return;
    indexes.current = new Map(
      rows.slice(start, end).map((row, offset) => [row.id, start + offset]),
    );
    observer.disconnect();
    for (const tr of drawnRows(tableElement, CENTER)) observer.observe(tr);
  }, [observer, tableElement, rows, start, end]);
}

export { DataTableVirtualBody };

export type { DataTableVirtualBodyProps };
