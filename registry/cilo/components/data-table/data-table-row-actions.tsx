"use client";

import * as React from "react";
import type {
  DisplayColumnDef,
  Row,
  RowData,
  StockFeatures,
  TableFeatures,
} from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { IconPlaceholder } from "@/lib/icon-placeholder";

// A command on the row; `disabled` reads the row, so one list serves every row.
// TFeatures types the row's table, e.g. its meta: the table's own, typeof features.
interface DataTableRowActionItem<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  type?: "item";
  label: string;
  onSelect: (row: Row<TFeatures, TData>) => void;
  shortcut?: string;
  variant?: "destructive";
  disabled?: (row: Row<TFeatures, TData>) => boolean;
}

// One value of the row picked from a submenu, as the tasks example's Labels.
interface DataTableRowActionRadio<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  type: "radio";
  label: string;
  value: (row: Row<TFeatures, TData>) => string;
  options: ReadonlyArray<{ value: string; label: string }>;
  onValueChange: (row: Row<TFeatures, TData>, value: string) => void;
}

interface DataTableRowActionSeparator {
  type: "separator";
}

// Items under an optional heading.
interface DataTableRowActionGroup<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  type: "group";
  label?: string;
  actions: ReadonlyArray<
    | DataTableRowActionItem<TFeatures, TData>
    | DataTableRowActionRadio<TFeatures, TData>
  >;
}

type DataTableRowAction<
  TFeatures extends TableFeatures,
  TData extends RowData,
> =
  | DataTableRowActionItem<TFeatures, TData>
  | DataTableRowActionRadio<TFeatures, TData>
  | DataTableRowActionSeparator
  | DataTableRowActionGroup<TFeatures, TData>;

interface DataTableRowActionsProps<
  TFeatures extends TableFeatures,
  TData extends RowData,
> extends Omit<
  React.ComponentProps<typeof DropdownMenuTrigger>,
  "className" | "children" | "render" | "ref"
> {
  row: Row<TFeatures, TData>;
  actions: ReadonlyArray<DataTableRowAction<TFeatures, TData>>;
  // Names the trigger "Open menu for <label>"; "Open menu" without it.
  label?: string;
  className?: string;
}

// A click in the menu, on its trigger or in its portaled popup, never reaches onRowClick.
function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

// The rows beside a trigger's, nearest first: following ones, then preceding ones; a
// detail row under a row is skipped.
function rowsAround(row: Element) {
  const rows: Element[] = [];
  let next = row.nextElementSibling;
  for (; next; next = next.nextElementSibling) rows.push(next);
  let last = row.previousElementSibling;
  for (; last; last = last.previousElementSibling) rows.push(last);

  return rows.filter((tr) => !tr.hasAttribute("data-sub-row"));
}

// The control in a row's cell at the trigger's column.
function controlAt(row: Element, at: number) {
  return row.children[at]?.querySelector<HTMLElement>("button") ?? null;
}

// Where focus goes once its row has left, run after the rows leaving with it are gone: the
// same column's control in the nearest row left, the next one first, else the table.
function focusAfterRow(
  trigger: HTMLElement,
  rowId: string,
  held: () => boolean,
) {
  const cell = trigger.closest("td, th");
  const row = cell?.parentElement;
  const table = cell?.closest("table");
  if (!cell || !row || !table) return () => {};
  const at = Array.prototype.indexOf.call(row.children, cell);
  const around = rowsAround(row);

  return () => {
    // Something else took focus meanwhile, e.g. the owner's own undo button.
    const active = document.activeElement;
    if (active && active !== document.body) return;
    // A row drawn again in another body (pinned) keeps focus; one still held only scrolled
    // out of a virtual window, so focus is not moved to another record.
    const again = Array.from(
      table.querySelectorAll("tr[data-row-id]:not([data-sub-row])"),
    ).find((tr) => tr.getAttribute("data-row-id") === rowId);
    if (again) return controlAt(again, at)?.focus();
    if (held()) return;
    for (const sibling of around) {
      const control = sibling.isConnected ? controlAt(sibling, at) : null;
      if (control) return control.focus();
    }
    if (!table.isConnected) return;
    table.tabIndex = -1;
    table.focus();
  };
}

// While focus is on the trigger or in its menu, a row the action (or a later update, a
// server's answer) takes out of the table hands focus to a neighbour rather than the page.
function useFocusAfterRow<
  TFeatures extends TableFeatures,
  TData extends RowData,
>(
  row: Row<TFeatures, TData>,
  triggerRef: React.RefObject<HTMLElement | null>,
  menusRef: React.RefObject<Set<HTMLElement>>,
) {
  const { id, table } = row;

  React.useLayoutEffect(() => {
    const trigger = triggerRef.current;
    const menus = menusRef.current;

    // Runs on unmount before the row's elements leave, so focus and siblings still read true.
    return () => {
      const active = document.activeElement;
      const owned =
        active === trigger ||
        Array.from(menus).some((menu) => menu.contains(active));
      if (!trigger || !owned) return;
      // Among the rows the body draws, if not in its window: rowsById also holds other pages.
      const held = () =>
        table.getRowModel().rows.some((other) => other.id === id);
      requestAnimationFrame(focusAfterRow(trigger, id, held));
    };
  }, [id, table, triggerRef, menusRef]);
}

function ActionEntry<TFeatures extends TableFeatures, TData extends RowData>({
  action,
  row,
  menuRef,
}: {
  action:
    | DataTableRowActionItem<TFeatures, TData>
    | DataTableRowActionRadio<TFeatures, TData>;
  row: Row<TFeatures, TData>;
  menuRef: React.RefCallback<HTMLElement>;
}) {
  if (action.type === "radio") {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger>{action.label}</DropdownMenuSubTrigger>
        <DropdownMenuSubContent ref={menuRef}>
          <DropdownMenuRadioGroup
            value={action.value(row)}
            onValueChange={(value: string) => action.onValueChange(row, value)}
          >
            {action.options.map((option) => (
              <DropdownMenuRadioItem key={option.value} value={option.value}>
                {option.label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    );
  }

  return (
    <DropdownMenuItem
      variant={action.variant}
      disabled={action.disabled?.(row)}
      onClick={() => action.onSelect(row)}
    >
      {action.label}
      {action.shortcut && (
        <DropdownMenuShortcut>{action.shortcut}</DropdownMenuShortcut>
      )}
    </DropdownMenuItem>
  );
}

// shadcn's tasks example row actions, built from a list: items, groups, separators and a
// radio submenu, each reading the row it opens on.
function DataTableRowActions<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  row,
  actions,
  label,
  className,
  ...props
}: DataTableRowActionsProps<TFeatures, TData>) {
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  // The menu's popups, its submenus' too, which hold focus while open.
  const menusRef = React.useRef(new Set<HTMLElement>());
  const menuRef = React.useCallback((menu: HTMLElement | null) => {
    if (!menu) return;
    menusRef.current.add(menu);

    return () => {
      menusRef.current.delete(menu);
    };
  }, []);
  useFocusAfterRow(row, triggerRef, menusRef);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        ref={triggerRef}
        render={<Button variant="ghost" size="icon-sm" />}
        onClick={stopRowClick}
        data-slot="data-table-row-actions"
        className={className}
        {...props}
      >
        <IconPlaceholder
          lucide="MoreHorizontalIcon"
          hugeicons="MoreHorizontalCircle01Icon"
          phosphor="DotsThreeOutlineIcon"
          tabler="IconDots"
          remixicon="RiMoreLine"
        />
        <span className="sr-only">
          {label ? `Open menu for ${label}` : "Open menu"}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        ref={menuRef}
        align="end"
        className="w-40"
        onClick={stopRowClick}
      >
        {actions.map((action, index) => {
          if (action.type === "separator") {
            return <DropdownMenuSeparator key={index} />;
          }
          if (action.type === "group") {
            return (
              <DropdownMenuGroup key={index}>
                {action.label && (
                  <DropdownMenuLabel>{action.label}</DropdownMenuLabel>
                )}
                {action.actions.map((entry, at) => (
                  <ActionEntry
                    key={at}
                    action={entry}
                    row={row}
                    menuRef={menuRef}
                  />
                ))}
              </DropdownMenuGroup>
            );
          }

          return (
            <ActionEntry
              key={index}
              action={action}
              row={row}
              menuRef={menuRef}
            />
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

interface DataTableActionsColumnOptions<
  TFeatures extends TableFeatures,
  TData extends RowData,
> {
  actions: ReadonlyArray<DataTableRowAction<TFeatures, TData>>;
  // The column's id, "actions" by default.
  id?: string;
  // What each row's trigger is named for, e.g. its title.
  getRowLabel?: (row: Row<TFeatures, TData>) => string;
  // The column's name, read out but not shown; "Actions" by default.
  header?: string;
}

// A display column of row menus that neither sorts nor hides. Called with the table's
// types, createActionsColumn<typeof features, Row>({ actions }).
function createActionsColumn<
  TFeatures extends TableFeatures,
  TData extends RowData,
>({
  actions,
  id = "actions",
  getRowLabel,
  header = "Actions",
}: DataTableActionsColumnOptions<TFeatures, TData>): DisplayColumnDef<
  TFeatures,
  TData
> {
  // Built over every stock feature, since sorting and hiding are options only those add.
  const column: DisplayColumnDef<StockFeatures, TData> = {
    id,
    header: () => <span className="sr-only">{header}</span>,
    meta: { label: header },
    enableSorting: false,
    enableHiding: false,
    cell: ({ row: cellRow }) => {
      const row = cellRow as unknown as Row<TFeatures, TData>;

      return (
        <DataTableRowActions
          row={row}
          actions={actions}
          label={getRowLabel?.(row)}
        />
      );
    },
  };

  return column as unknown as DisplayColumnDef<TFeatures, TData>;
}

export { DataTableRowActions, createActionsColumn };

export type {
  DataTableRowActionItem,
  DataTableRowActionRadio,
  DataTableRowActionSeparator,
  DataTableRowActionGroup,
  DataTableRowAction,
  DataTableRowActionsProps,
  DataTableActionsColumnOptions,
};
