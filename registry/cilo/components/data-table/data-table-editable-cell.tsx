"use client";

import * as React from "react";
import {
  assignPrototypeAPIs,
  assignTableAPIs,
  functionalUpdate,
  makeStateUpdater,
  type CellContext,
  type CellData,
  type OnChangeFn,
  type Row,
  type RowData,
  type TableFeature,
  type TableFeatures,
  type Updater,
} from "@tanstack/react-table";

import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useDataTablePartContext } from "@/components/ui/cilo/data-table/data-table";
import {
  getColumnLabel,
  type DataTableColumnOption,
  type DataTableReactTable,
} from "@/components/ui/cilo/data-table/data-table-types";

// The one cell being edited, by its row's and its column's id.
interface DataTableEditingCell {
  rowId: string;
  columnId: string;
}

interface DataTableEditingState {
  editingCell: DataTableEditingCell | null;
}

interface DataTableEditingOptions {
  // Turns editing off for the whole table; columns opt in with enableCellEditing.
  enableCellEditing?: boolean;
  onEditingCellChange?: OnChangeFn<DataTableEditingCell | null>;
  // A committed value; the owner writes it into its data, immutably.
  onCellEdit?: (rowId: string, columnId: string, value: unknown) => void;
}

interface DataTableEditingColumnDef {
  enableCellEditing?: boolean;
}

interface DataTableEditingTable {
  getEditingCell: () => DataTableEditingCell | null;
  setEditingCell: (updater: Updater<DataTableEditingCell | null>) => void;
  stopEditing: () => void;
}

interface DataTableEditingCellAPI {
  getCanEdit: () => boolean;
  getIsEditing: () => boolean;
  startEditing: () => void;
  // Hands the value to onCellEdit (unless it is unchanged) and stops editing.
  commitEdit: (value: unknown) => void;
}

declare module "@tanstack/react-table" {
  interface Plugins {
    ciloEditingFeature: TableFeature;
  }
  interface TableState_FeatureMap {
    ciloEditingFeature: DataTableEditingState;
  }
  // Merged declarations repeat TanStack's type parameters, which these maps leave unread.
  interface TableOptions_FeatureMap<
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- named as TanStack declares it
    TFeatures extends TableFeatures,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- named as TanStack declares it
    TData extends RowData,
  > {
    ciloEditingFeature: DataTableEditingOptions;
  }
  interface Table_FeatureMap<
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- named as TanStack declares it
    TFeatures extends TableFeatures,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- named as TanStack declares it
    TData extends RowData,
  > {
    ciloEditingFeature: DataTableEditingTable;
  }
  interface ColumnDef_FeatureMap<
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- named as TanStack declares it
    TFeatures extends TableFeatures,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- named as TanStack declares it
    TData extends RowData,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- named as TanStack declares it
    TValue extends CellData,
  > {
    ciloEditingFeature: DataTableEditingColumnDef;
  }
  interface Cell_FeatureMap {
    ciloEditingFeature: DataTableEditingCellAPI;
  }
}

// What the feature reads off a table of any features: its state atom and its options.
interface EditingTable {
  atoms: { editingCell?: { get: () => DataTableEditingCell | null } };
  options: DataTableEditingOptions;
}

interface EditingCellObject {
  column: { id: string; columnDef: DataTableEditingColumnDef };
  row: { id: string };
  table: EditingTable;
  getValue: () => unknown;
}

interface KeptDraft extends DataTableEditingCell {
  draft: string;
  error?: string;
}

// The draft of the edit a table has open, as its editor last drew it: an editor drawn again
// for that cell (scrolled back, its row pinned or returned) takes it up.
const keptDrafts = new WeakMap<object, KeptDraft>();

// Whether an edit names this cell; by its ids, as an owner may hand back a copy of the state.
function isCell(
  edit: DataTableEditingCell | null | undefined,
  rowId: string,
  columnId: string,
): boolean {
  return edit?.rowId === rowId && edit.columnId === columnId;
}

function editingOf(table: unknown): DataTableEditingCell | null {
  return (table as EditingTable).atoms.editingCell?.get() ?? null;
}

function setEditing(
  table: unknown,
  updater: Updater<DataTableEditingCell | null>,
) {
  (table as EditingTable).options.onEditingCellChange?.((old) =>
    functionalUpdate(updater, old),
  );
}

function canEdit(cell: EditingCellObject): boolean {
  return (
    cell.table.options.enableCellEditing !== false &&
    cell.column.columnDef.enableCellEditing === true
  );
}

// Editing state and its APIs: one cell at a time, started on the cell, committed through
// onCellEdit, stopped on the table.
const ciloEditingFeature: TableFeature = {
  getInitialState: (state) => ({ editingCell: null, ...state }),
  getDefaultTableOptions: (table) => ({
    onEditingCellChange: makeStateUpdater("editingCell", table),
  }),
  constructTableAPIs: (table) => {
    assignTableAPIs("ciloEditingFeature", table, {
      table_getEditingCell: { fn: () => editingOf(table) },
      table_setEditingCell: {
        fn: (updater: Updater<DataTableEditingCell | null>) =>
          setEditing(table, updater),
      },
      table_stopEditing: { fn: () => setEditing(table, null) },
    });
  },
  assignCellPrototype: (prototype, table) => {
    assignPrototypeAPIs("ciloEditingFeature", prototype, table, {
      cell_getCanEdit: { fn: (cell: EditingCellObject) => canEdit(cell) },
      cell_getIsEditing: {
        fn: (cell: EditingCellObject) => {
          const editing = editingOf(cell.table);

          return (
            editing?.rowId === cell.row.id &&
            editing.columnId === cell.column.id
          );
        },
      },
      cell_startEditing: {
        fn: (cell: EditingCellObject) => {
          if (!canEdit(cell)) return;
          // A new edit starts from the value, never from a draft an earlier one left.
          keptDrafts.delete(cell.table);
          setEditing(cell.table, {
            rowId: cell.row.id,
            columnId: cell.column.id,
          });
        },
      },
      cell_commitEdit: {
        fn: (cell: EditingCellObject, value: unknown) => {
          if (!Object.is(value, cell.getValue())) {
            cell.table.options.onCellEdit?.(cell.row.id, cell.column.id, value);
          }
          setEditing(cell.table, null);
        },
      },
    });
  },
};

// Spread into `tableFeatures` to let cells of an editableCell column be edited.
const editingFeatures = { ciloEditingFeature };

// A row as validate gets it, from a table of any features.
type EditableCellRow<TData extends RowData> = Row<TableFeatures, TData>;

interface EditableCellBase<TValue> {
  // What a select column picks from; its label is shown for the value.
  options?: DataTableColumnOption[];
  // How the value shows while not edited, String(value) by default.
  format?: (value: TValue) => React.ReactNode;
  // The value as the cell's name announces it; else format's text, else what shows plain.
  formatLabel?: (value: TValue) => string;
  // Whose decimal separator a number box takes besides ".", the reader's by default.
  locale?: Intl.LocalesArgument;
}

// A number box: validate gets the parsed number, null once emptied.
interface EditableNumberCellOptions<
  TData extends RowData,
  TValue,
> extends EditableCellBase<TValue> {
  input: "number";
  // A message when the value cannot be kept, nothing when it can.
  validate?: (
    value: number | null,
    row: EditableCellRow<TData>,
  ) => string | undefined;
}

// A text box (the default) or a stock Select of options: validate gets the draft as text, as
// any text can arrive whatever the column holds.
interface EditableTextCellOptions<
  TData extends RowData,
  TValue,
> extends EditableCellBase<TValue> {
  input?: "text" | "select";
  validate?: (value: string, row: EditableCellRow<TData>) => string | undefined;
}

type DataTableEditableCellOptions<TData extends RowData, TValue> =
  | EditableNumberCellOptions<TData, TValue>
  | EditableTextCellOptions<TData, TValue>;

interface EditableCellColumn<TData extends RowData, TValue> {
  cell: <TFeatures extends TableFeatures>(
    context: CellContext<TFeatures, TData, TValue>,
  ) => React.ReactNode;
  enableCellEditing: true;
}

// A cell's context read as a table of any features, once: each feature's API is checked
// with `in` before use, as a table registers only some.
function anyFeatures<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TValue,
>(
  context: CellContext<TFeatures, TData, TValue>,
): CellContext<TableFeatures, TData, TValue> {
  return context as unknown as CellContext<TableFeatures, TData, TValue>;
}

// validate as the editor calls it, with the value parseDraft gave for the input it typed.
function validatorOf<TData extends RowData, TValue>(
  options: DataTableEditableCellOptions<TData, TValue>,
) {
  return options.validate as
    | ((value: unknown, row: EditableCellRow<TData>) => string | undefined)
    | undefined;
}

// The locale's decimal separator: a phone in a comma locale offers "," on the decimal keypad.
function decimalSeparator(locale: Intl.LocalesArgument) {
  const parts = new Intl.NumberFormat(locale).formatToParts(1.5);

  return parts.find((part) => part.type === "decimal")?.value ?? ".";
}

// The cell's typed draft as a value, or the message why it is none. A number takes "." or
// its locale's separator; a "," elsewhere may group thousands, so it is refused, not guessed.
function parseDraft(
  input: "text" | "number" | "select",
  draft: string,
  locale: Intl.LocalesArgument,
): { value: unknown } | { error: string } {
  if (input !== "number") return { value: draft };
  if (draft.trim() === "") return { value: null };
  const separator = decimalSeparator(locale);
  const normalized = (
    separator === "." ? draft : draft.replace(separator, ".")
  ).trim();
  // Number() also reads 0x, 0b and 0o literals; only decimal text, exponent included.
  if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(normalized)) {
    return { error: "Enter a number." };
  }
  const value = Number(normalized);

  return Number.isFinite(value) ? { value } : { error: "Enter a number." };
}

function plainValue(value: unknown): string {
  return value === null || value === undefined ? "" : String(value);
}

// Whether the table still draws the cell: its row on the page or pinned, its column shown.
function isDrawn<TData extends RowData, TValue>({
  table,
  row,
  column,
}: CellContext<TableFeatures, TData, TValue>): boolean {
  if ("getIsVisible" in column && !column.getIsVisible()) return false;
  const pinned =
    "getTopRows" in table
      ? [...table.getTopRows(), ...table.getBottomRows()]
      : [];

  return [...table.getRowModel().rows, ...pinned].some(
    (each) => each.id === row.id,
  );
}

// Focus went with an unmounted editor, so a returning one may take it without stealing it.
function focusLost() {
  const active = document.activeElement;

  return !active || active === document.body;
}

// A click inside an editable cell never reaches a row's own onRowClick.
function stopRowClick(event: React.MouseEvent) {
  event.stopPropagation();
}

const OPEN_KEYS = new Set(["Enter", "F2", " "]);

// The cell of a cell selection, which holds the grid's focus and opens the editor by its keys.
const GRIDCELL = "[role=gridcell], [role=rowheader]";

// Whether the cell takes part in a cell selection (the cell selection part's feature).
function inCellSelection(cell: object): boolean {
  return (
    "getCanSelect" in cell &&
    (cell as { getCanSelect: () => boolean }).getCanSelect()
  );
}

// The table a cell belongs to as useTable built it: the one instance behind every table object
// useTable gives, which carries its Subscribe.
type SubscribingTable = Pick<
  DataTableReactTable<TableFeatures, RowData>,
  "Subscribe"
>;

function subscribing(table: object): SubscribingTable {
  return table as SubscribingTable;
}

interface EditableCellProps<TData extends RowData, TValue> {
  context: CellContext<TableFeatures, TData, TValue>;
  options: DataTableEditableCellOptions<TData, TValue>;
}

function EditableCell<TData extends RowData, TValue>({
  context,
  options,
}: EditableCellProps<TData, TValue>) {
  // Throws outside a DataTable. The key is new only when an option a renderer reads changes
  // (enableCellEditing): selected below, it redraws a memoised cell on that change.
  const { optionsKey } = useDataTablePartContext();
  const { cell, column, row } = context;
  const table = subscribing(context.table);
  // Set when the editor closes by a key, so focus returns to the cell's value.
  const returnFocus = React.useRef(false);
  const value = context.getValue();
  const label = getColumnLabel(column);
  const input = options.input ?? "text";
  const shown =
    input === "select"
      ? (options.options?.find((option) => option.value === value)?.label ??
        plainValue(value))
      : plainValue(value);
  const formatted = options.format?.(value);
  const spoken =
    options.formatLabel?.(value) ??
    (typeof formatted === "string" ? formatted : shown);
  const display = options.format ? formatted : shown;

  if (!("getIsEditing" in cell) || !cell.getCanEdit()) return display;

  const close = (byKey: boolean) => {
    returnFocus.current = byKey;
  };

  return (
    <table.Subscribe
      selector={(state) => {
        const editing = (state as Partial<DataTableEditingState>).editingCell;

        return {
          editing: editing?.rowId === row.id && editing.columnId === column.id,
          // In a cell selection the gridcell is the tab stop and takes Enter and F2.
          grid: inCellSelection(cell),
          optionsKey,
        };
      }}
    >
      {({ editing, grid }: { editing: boolean; grid: boolean }) =>
        editing ? (
          <CellEditor
            context={context}
            options={options}
            label={label}
            display={display}
            onClose={close}
          />
        ) : (
          <div
            ref={(element) => {
              if (element && returnFocus.current) {
                returnFocus.current = false;
                // A gridcell takes focus back, so the grid's keys move on from it.
                const gridcell = grid && element.closest<HTMLElement>(GRIDCELL);
                (gridcell || element).focus();
              }
            }}
            role="button"
            tabIndex={grid ? -1 : 0}
            aria-label={`Edit ${label}: ${spoken || "empty"}`}
            aria-keyshortcuts="Enter F2"
            data-editable-cell=""
            className="-mx-1 min-h-5 cursor-text rounded-sm px-1 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            // A click opens it, as a button's activation: a screen reader and a tap send one.
            onClick={(event) => {
              stopRowClick(event);
              // In a cell selection, Shift, Ctrl or Cmd+click extends or toggles the selection.
              if (grid && (event.shiftKey || event.ctrlKey || event.metaKey)) {
                return;
              }
              cell.startEditing();
            }}
            onKeyDown={(event) => {
              if (!OPEN_KEYS.has(event.key)) return;
              event.preventDefault();
              cell.startEditing();
            }}
          >
            {display}
          </div>
        )
      }
    </table.Subscribe>
  );
}

interface CellEditorProps<TData extends RowData, TValue> {
  context: CellContext<TableFeatures, TData, TValue>;
  options: DataTableEditableCellOptions<TData, TValue>;
  label: string;
  // The value as the cell shows it, which keeps the cell's size under the editor.
  display: React.ReactNode;
  // Called as the editor goes; byKey returns focus to the cell.
  onClose: (byKey: boolean) => void;
}

// The open editor: a stock Input for text and numbers, a stock Select for options.
function CellEditor<TData extends RowData, TValue>({
  context,
  options,
  label,
  display,
  onClose,
}: CellEditorProps<TData, TValue>) {
  const { cell, column, row, table } = context;
  const input = options.input ?? "text";
  const [initial] = React.useState(() => plainValue(context.getValue()));
  // The draft and message this cell's editor had as it was last drawn, e.g. scrolled away.
  const [kept] = React.useState(() => {
    const slot = keptDrafts.get(table);

    return isCell(slot, row.id, column.id) ? slot : undefined;
  });
  const [draft, setDraft] = React.useState(kept?.draft ?? initial);
  const [error, setError] = React.useState(kept?.error);
  // Counts refused commits: each one draws the message anew, so it is announced again.
  const [refusals, setRefusals] = React.useState(0);
  // The select's popup: open as the editor opens, closed again by a choice that fails validate.
  const [open, setOpen] = React.useState(!kept);
  // Set once the editor commits or cancels, so a later blur does nothing.
  const done = React.useRef(false);
  const errorId = React.useId();
  const trigger = React.useRef<HTMLButtonElement>(null);
  // A stable ref runs once, so a re-render never pulls focus back into the input. A kept
  // draft takes focus only where focus went with the old editor, its caret after the draft.
  const focusInput = React.useCallback(
    (element: HTMLInputElement | null) => {
      if (!element || (kept && !focusLost())) return;
      element.focus();
      const end = element.value.length;
      if (kept) element.setSelectionRange(end, end);
      else element.select();
    },
    [kept],
  );
  // A select drawn again for a kept draft, its popup closed, takes focus as the input does.
  React.useLayoutEffect(() => {
    if (kept && focusLost()) trigger.current?.focus();
  }, [kept]);

  // The draft's value, or its message: a parse error first, then the column's own check.
  const check = (text: string) => {
    const parsed = parseDraft(input, text, options.locale);
    if ("error" in parsed) return parsed;
    const message = validatorOf(options)?.(parsed.value, row);

    return message ? { error: message } : parsed;
  };

  // The edit ends here, and the draft kept for it goes.
  const forget = () => {
    if (isCell(keptDrafts.get(table), row.id, column.id)) {
      keptDrafts.delete(table);
    }
  };

  // What an unmount before a commit or cancel does with the draft, renewed after each render.
  const unfinished = React.useRef(() => {});
  React.useLayoutEffect(() => {
    const cellId = { rowId: row.id, columnId: column.id };
    // Kept as drawn, so an editor drawn again in this commit or a later one takes it up.
    if (!done.current) keptDrafts.set(table, { ...cellId, draft, error });
    unfinished.current = () => {
      // The edit moved to another cell or stopped, and its draft went with it.
      if (!isCell(table.getEditingCell(), row.id, column.id)) {
        forget();

        return;
      }
      // Only undrawn (out of a virtual window) or drawn elsewhere: the draft stays kept.
      if (isDrawn(context)) return;
      // The row left (a filter, a page, a delete): the edit ends as leaving the input ends
      // it, and a draft refused as a value waits with its message for the row's return.
      const result = draft === initial ? undefined : check(draft);
      if (result && "error" in result) {
        keptDrafts.set(table, { ...cellId, draft, error: result.error });

        return;
      }
      forget();
      if (result) cell.commitEdit(result.value);
      else table.stopEditing();
    };
  });
  // On unmount; StrictMode's trial one finds the cell still drawn and only keeps the draft.
  React.useEffect(
    () => () => {
      if (!done.current) unfinished.current();
    },
    [],
  );

  const cancel = (byKey: boolean) => {
    done.current = true;
    forget();
    onClose(byKey);
    context.table.stopEditing();
  };

  const commit = (text: string, byKey: boolean) => {
    // An untouched draft is no edit, even where the value shows as "" (null, undefined).
    if (text === initial) {
      cancel(byKey);

      return;
    }
    const result = check(text);
    if ("error" in result) {
      setError(result.error);
      setRefusals((count) => count + 1);

      return;
    }
    done.current = true;
    forget();
    onClose(byKey);
    cell.commitEdit(result.value);
  };

  const message = error && (
    <EditorError key={refusals} id={errorId}>
      {error}
    </EditorError>
  );

  if (input === "select") {
    const items = (options.options ?? []).map(({ label: text, value }) => ({
      label: text,
      value,
    }));

    return (
      <EditorFrame display={display} message={message}>
        <Select
          items={items}
          open={open}
          value={draft === "" ? null : draft}
          onValueChange={(next) => {
            if (next === null || done.current) return;
            setDraft(next);
            commit(next, true);
          }}
          onOpenChange={(next, details) => {
            setOpen(next);
            // A picked item was handled by onValueChange: committed, or kept with its message.
            if (next || done.current || details.reason === "item-press") {
              return;
            }
            cancel(
              details.reason !== "outside-press" &&
                details.reason !== "focus-out",
            );
          }}
        >
          <SelectTrigger
            size="sm"
            className="w-full"
            aria-label={label}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            ref={trigger}
            autoFocus={!kept}
            onKeyDown={(event) => {
              // With the popup closed on a refused choice, Escape still cancels.
              if (!open && event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                cancel(true);
              }
            }}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {(options.options ?? []).map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.icon}
                  {option.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </EditorFrame>
    );
  }

  return (
    <EditorFrame display={display} message={message}>
      <Input
        ref={focusInput}
        value={draft}
        inputMode={input === "number" ? "decimal" : undefined}
        aria-label={label}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="h-8 in-data-[align=center]:text-center in-data-[align=end]:text-end"
        onChange={(event) => {
          setDraft(event.target.value);
          // Once a message shows, it follows the draft as it is corrected.
          if (error) {
            const result = check(event.target.value);
            setError("error" in result ? result.error : undefined);
          }
        }}
        onKeyDown={(event) => {
          // Enter that ends an IME composition is not a commit; Safari sends it as keyCode 229.
          if (event.nativeEvent.isComposing || event.keyCode === 229) return;
          if (event.key === "Enter") {
            event.preventDefault();
            commit(draft, true);
          } else if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            cancel(true);
          }
        }}
        onBlur={() => {
          // An invalid draft stays open with its message rather than being lost.
          if (!done.current) commit(draft, false);
        }}
      />
    </EditorFrame>
  );
}

interface EditorFrameProps {
  display: React.ReactNode;
  message: React.ReactNode;
  children: React.ReactNode;
}

// The value stays in the cell unseen and holds its size; the control lies over it, centred,
// so an editor that opens or closes moves neither the row nor the columns.
function EditorFrame({ display, message, children }: EditorFrameProps) {
  return (
    // A select's popup is portalled, but its clicks still bubble to the row through React.
    <div className="flex flex-col gap-1" onClick={stopRowClick}>
      <div className="relative">
        <div aria-hidden="true" className="invisible min-h-5">
          {display}
        </div>
        <div className="absolute inset-0 flex items-center">{children}</div>
      </div>
      {message}
    </div>
  );
}

// An alert, as the stock FieldError: read out as it appears and as it changes with the draft.
// It wraps within the column and adds no width of its own to it.
function EditorError({ id, children }: React.ComponentProps<"p">) {
  return (
    <p
      id={id}
      role="alert"
      className="w-0 min-w-full text-xs break-words whitespace-normal text-destructive"
    >
      {children}
    </p>
  );
}

// A column's renderer and opt-in in one spread. A click, Enter, F2 or space opens the editor (in a
// cell selection Enter or F2 on its gridcell); Enter or leaving commits, Escape cancels.
function editableCell<TData extends RowData, TValue = unknown>(
  options: EditableNumberCellOptions<TData, TValue>,
): EditableCellColumn<TData, TValue>;
function editableCell<TData extends RowData, TValue = unknown>(
  options?: EditableTextCellOptions<TData, TValue>,
): EditableCellColumn<TData, TValue>;
// Options kept in a variable of the exported type, either kind.
function editableCell<TData extends RowData, TValue = unknown>(
  options?: DataTableEditableCellOptions<TData, TValue>,
): EditableCellColumn<TData, TValue>;
function editableCell<TData extends RowData, TValue = unknown>(
  options: DataTableEditableCellOptions<TData, TValue> = {},
): EditableCellColumn<TData, TValue> {
  return {
    cell: (context) => (
      <EditableCell context={anyFeatures(context)} options={options} />
    ),
    enableCellEditing: true,
  };
}

export { ciloEditingFeature, editingFeatures, editableCell };

export type {
  DataTableEditingCell,
  DataTableEditingState,
  DataTableEditingOptions,
  DataTableEditingColumnDef,
  DataTableEditingTable,
  DataTableEditingCellAPI,
  DataTableEditableCellOptions,
};
