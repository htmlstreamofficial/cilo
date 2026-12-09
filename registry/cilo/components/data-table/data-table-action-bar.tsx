"use client";

import * as React from "react";
import {
  rowSelectionFeature,
  type Row,
  type RowData,
  type RowSelectionState,
  type TableFeatures,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

import {
  type DataTableReactTable,
  asDataTable,
  getCountedSelectedIds,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures` for a table that shows DataTableActionBar.
const actionBarFeatures = { rowSelectionFeature };

// What an action works on: the selected rows the filters keep, at any depth and never a
// group's own row, and their ids (with server paging, also those of rows on other pages).
interface DataTableActionBarSelection<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  rows: Array<Row<TFeatures, TData>>;
  ids: string[];
  table: DataTableReactTable<TFeatures, TData>;
}

interface DataTableActionBarProps<
  TFeatures extends DataTableRequires<"rowSelectionFeature">,
  TData extends RowData,
> extends Omit<React.ComponentProps<"div">, "children"> {
  table: DataTableReactTable<TFeatures, TData>;
  // The actions, or a function of the selection that returns them.
  children?:
    | React.ReactNode
    | ((
        selection: DataTableActionBarSelection<TFeatures, TData>,
      ) => React.ReactNode);
  // The count's wording, "n selected" by default.
  formatCount?: (count: number) => string;
  // Where focus goes when the bar leaves with focus inside; where it came from by default.
  finalFocus?: React.RefObject<HTMLElement | null>;
}

// Marks a control the bar took out of the tab order, so it still counts as one.
const ROVED = "data-roving-tabindex";

const CONTROLS = `button:not(:disabled), a[href], [tabindex], [${ROVED}]`;

const NONE: RowSelectionState = {};

// Pixels kept between the bar and a control scrolled clear of it, room for a focus ring.
const FOCUS_GAP = 8;

// What decides which rows count as selected: the selection, the filters and the groups.
function selectionState(state: object) {
  const { rowSelection, columnFilters, globalFilter, grouping } = state as {
    rowSelection?: RowSelectionState;
    columnFilters?: unknown;
    globalFilter?: unknown;
    grouping?: unknown;
  };

  return { rowSelection, columnFilters, globalFilter, grouping };
}

function defaultCount(count: number) {
  return `${count} selected`;
}

// The controls the arrow keys move between; a form field keeps its own keys and tab stop.
function barControls(bar: HTMLElement): HTMLElement[] {
  return [...bar.querySelectorAll<HTMLElement>(CONTROLS)].filter(
    (element) =>
      !element.matches("input, textarea, select, :disabled") &&
      !element.closest('[aria-hidden="true"], [hidden], [inert]') &&
      (element.hasAttribute(ROVED) || element.tabIndex >= 0),
  );
}

// APG's toolbar is one tab stop: the control last focused in the bar while it is still
// there, else the first; every other control leaves the tab order.
function rove(bar: HTMLElement, active: HTMLElement | null) {
  const controls = barControls(bar);
  const current = active && controls.includes(active) ? active : controls[0];
  for (const control of controls) {
    const tabIndex = control === current ? "0" : "-1";
    if (control.getAttribute("tabindex") !== tabIndex) {
      control.setAttribute("tabindex", tabIndex);
    }
    if (!control.hasAttribute(ROVED)) control.setAttribute(ROVED, "");
  }
}

// What the bar sticks to: its nearest ancestor that scrolls, the page when none does.
function scrollBox(bar: HTMLElement): Element {
  const { body, documentElement, scrollingElement } = bar.ownerDocument;
  let node = bar.parentElement;
  while (node && node !== body && node !== documentElement) {
    if (/auto|scroll|hidden/.test(getComputedStyle(node).overflowY))
      return node;
    node = node.parentElement;
  }

  return scrollingElement ?? documentElement;
}

// Stuck over the rows at phone width, the bar can hide the control Tab lands on: its box
// scrolls that control clear. A pointer's click stays put, and so does what cannot fit.
function scrollClear(bar: HTMLElement, target: Element) {
  if (bar.contains(target) || !target.matches(":focus-visible")) return;
  const over = bar.getBoundingClientRect();
  const rect = target.getBoundingClientRect();
  const left = Math.max(rect.left, over.left);
  const right = Math.min(rect.right, over.right);
  const top = Math.max(rect.top, over.top);
  const bottom = Math.min(rect.bottom, over.bottom);
  if (left >= right || top >= bottom) return;
  // Behind the bar only when the bar is what shows there, not a popup drawn above it;
  // a DOM without elementFromPoint shows nothing, so nothing scrolls in it.
  const shown = bar.ownerDocument.elementFromPoint?.(
    (left + right) / 2,
    (top + bottom) / 2,
  );
  if (!bar.contains(shown)) return;
  const box = scrollBox(bar);
  const room = over.top - Math.max(0, box.getBoundingClientRect().top);
  if (!box.contains(target) || rect.height + FOCUS_GAP > room) return;
  box.scrollBy({ top: rect.bottom - over.top + FOCUS_GAP });
}

// Arrow keys (mirrored right to left), Home and End move between the bar's controls.
function moveFocus(event: React.KeyboardEvent<HTMLDivElement>) {
  const target = event.target as HTMLElement;
  if (target.closest("input, textarea, select")) return;
  const controls = barControls(event.currentTarget);
  const index = controls.indexOf(target);
  if (index < 0) return;
  const last = controls.length - 1;
  const after = index === last ? 0 : index + 1;
  const before = index === 0 ? last : index - 1;
  const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
  const next = {
    ArrowRight: rtl ? before : after,
    ArrowLeft: rtl ? after : before,
    Home: 0,
    End: last,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  controls[next]?.focus();
}

// Bulk actions while rows are selected: a toolbar kept at the bottom of the viewport as
// long as the table is in view, never taking focus when it appears; the status says its count.
function DataTableActionBar<
  TFeatures extends DataTableRequires<"rowSelectionFeature">,
  TData extends RowData,
>({
  table: owner,
  children,
  formatCount = defaultCount,
  ...props
}: DataTableActionBarProps<TFeatures, TData>) {
  const table = asDataTable(owner);

  return (
    <table.Subscribe selector={selectionState}>
      {({ rowSelection = NONE }) => {
        const ids = getCountedSelectedIds(table, rowSelection);
        const count = ids.length;

        return (
          <>
            <div role="status" className="sr-only">
              {count > 0 ? formatCount(count) : ""}
            </div>
            {count > 0 && (
              <ActionBarToolbar
                onClear={() => table.resetRowSelection(true)}
                count={formatCount(count)}
                {...props}
              >
                {typeof children === "function"
                  ? children({
                      // The widened table's rows, which are the owner's own.
                      rows: table.getFilteredSelectedRowModel()
                        .flatRows as unknown as Array<Row<TFeatures, TData>>,
                      ids,
                      table: owner,
                    })
                  : children}
              </ActionBarToolbar>
            )}
          </>
        );
      }}
    </table.Subscribe>
  );
}

interface ActionBarToolbarProps extends Omit<
  React.ComponentProps<"div">,
  "children"
> {
  count: string;
  onClear: () => void;
  children?: React.ReactNode;
  finalFocus?: React.RefObject<HTMLElement | null>;
}

// Mounted while rows are selected; when it leaves with focus inside, focus goes back.
function ActionBarToolbar({
  onClear,
  count,
  children,
  finalFocus,
  className,
  onFocus,
  onKeyDown,
  ...props
}: ActionBarToolbarProps) {
  const bar = React.useRef<HTMLDivElement>(null);
  const cameFrom = React.useRef<HTMLElement | null>(null);
  const active = React.useRef<HTMLElement | null>(null);
  const finalTarget = React.useRef(finalFocus);

  React.useLayoutEffect(() => {
    finalTarget.current = finalFocus;
    if (bar.current) rove(bar.current, active.current);
  });

  // An action's own render can add, enable or re-index a control; it joins the one tab stop.
  React.useLayoutEffect(() => {
    const node = bar.current;
    if (!node) return;
    const observer = new MutationObserver(() => rove(node, active.current));
    observer.observe(node, {
      subtree: true,
      childList: true,
      attributeFilter: ["disabled", "tabindex", "hidden", "aria-hidden"],
    });

    return () => observer.disconnect();
  }, []);

  // A layout cleanup runs before the bar leaves the document, while focus is still in it;
  // it runs only on unmount, so a new finalFocus object never moves focus mid-selection.
  React.useLayoutEffect(() => {
    const node = bar.current;

    return () => {
      if (!node?.contains(document.activeElement)) return;
      const target = finalTarget.current?.current ?? cameFrom.current;
      if (target?.isConnected) target.focus();
    };
  }, []);

  // A browser counts a control under the bar as in view, so Tab would leave it hidden.
  React.useEffect(() => {
    const node = bar.current;
    if (!node) return;
    const page = node.ownerDocument;
    const onFocusIn = (event: FocusEvent) =>
      scrollClear(node, event.target as Element);
    // The bar may appear over the very checkbox whose press showed it.
    if (page.activeElement) scrollClear(node, page.activeElement);
    page.addEventListener("focusin", onFocusIn);

    return () => page.removeEventListener("focusin", onFocusIn);
  }, []);

  return (
    <div
      ref={bar}
      role="toolbar"
      aria-label="Selection actions"
      data-slot="data-table-action-bar"
      className={cn(
        "sticky bottom-4 z-10 mx-auto flex w-fit max-w-full flex-wrap items-center gap-2 rounded-lg border bg-background p-2 shadow-lg",
        className,
      )}
      onFocus={(event) => {
        const from = event.relatedTarget as HTMLElement | null;
        if (from && !event.currentTarget.contains(from))
          cameFrom.current = from;
        const target = event.target as HTMLElement;
        if (barControls(event.currentTarget).includes(target)) {
          active.current = target;
          rove(event.currentTarget, target);
        }
        onFocus?.(event);
      }}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        // A portaled popup's keys bubble through React; only keys from the bar's own DOM count.
        const own = event.currentTarget.contains(event.target as Node);
        if (event.defaultPrevented || !own) return;
        if (event.key === "Escape") {
          event.preventDefault();
          onClear();
          return;
        }
        moveFocus(event);
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        className="px-1 text-sm font-medium whitespace-nowrap tabular-nums"
      >
        {count}
      </span>
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Clear selection"
        onClick={onClear}
      >
        <IconPlaceholder
          lucide="XIcon"
          hugeicons="Cancel01Icon"
          phosphor="XIcon"
          tabler="IconX"
          remixicon="RiCloseLine"
        />
      </Button>
      {children != null && children !== false && (
        <>
          <Separator orientation="vertical" />
          {children}
        </>
      )}
    </div>
  );
}

type DataTableActionBarActionProps = React.ComponentProps<typeof Button>;

// An action in the bar: a stock small Button, outline by default, its label shown as text.
function DataTableActionBarAction({
  variant = "outline",
  size = "sm",
  ...props
}: DataTableActionBarActionProps) {
  return <Button variant={variant} size={size} {...props} />;
}

export { actionBarFeatures, DataTableActionBar, DataTableActionBarAction };

export type {
  DataTableActionBarSelection,
  DataTableActionBarProps,
  DataTableActionBarActionProps,
};
