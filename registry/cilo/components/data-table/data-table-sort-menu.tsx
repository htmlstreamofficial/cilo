"use client";

import * as React from "react";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core";
import {
  restrictToParentElement,
  restrictToVerticalAxis,
} from "@dnd-kit/modifiers";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import {
  createSortedRowModel,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_datetime,
  sortFn_text,
  type ColumnSort,
  type RowData,
  type SortingState,
  type TableFeatures,
  type TableState,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
  type DataTableInstance,
  type DataTableRequires,
} from "@/components/ui/cilo/data-table/data-table-types";

// Spread into `tableFeatures`: client-side sorting by several columns, with the functions a
// column's "auto" sort picks from (datetime, alphanumeric, text).
const multiSortFeatures = {
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
};

interface DataTableSortMenuProps<
  TFeatures extends DataTableRequires<"rowSortingFeature">,
  TData extends RowData,
> extends Omit<
  React.ComponentProps<typeof PopoverTrigger>,
  "className" | "children" | "render"
> {
  table: DataTableReactTable<TFeatures, TData>;
  // The trigger's text, "Sort" by default.
  label?: string;
  align?: "start" | "center" | "end";
  className?: string;
}

const DIRECTIONS = [
  { value: "asc", label: "Asc" },
  { value: "desc", label: "Desc" },
];

function sortingOf(state: TableState<TableFeatures>): SortingState {
  return (state as { sorting?: SortingState }).sorting ?? [];
}

// The most rules the table takes: one with enableMultiSort false, else maxMultiSortColCount.
function ruleLimit<TData extends RowData>(table: DataTableInstance<TData>) {
  if (table.options.enableMultiSort === false) return 1;

  return table.options.maxMultiSortColCount ?? Number.POSITIVE_INFINITY;
}

interface ColumnOption {
  value: string;
  label: string;
}

// Columns a rule may name: sortable ones, and in a list of several only those that multi-sort.
function offeredColumns<TData extends RowData>(
  table: DataTableInstance<TData>,
  sorting: SortingState,
  own: string | undefined,
) {
  const used = new Set(sorting.map((sort) => sort.id));
  const several = sorting.length > 1 || (!own && sorting.length > 0);

  return table
    .getAllLeafColumns()
    .filter(
      (column) =>
        column.getCanSort() &&
        (column.id === own || !used.has(column.id)) &&
        (!several || column.getCanMultiSort()),
    );
}

function labelOf<TData extends RowData>(
  table: DataTableInstance<TData>,
  id: UniqueIdentifier,
) {
  const column = table.getColumn(String(id));

  return column ? getColumnLabel(column) : String(id);
}

// Where focus goes after a change: a rule's column or remove button, or Add sort.
type FocusTarget = { rule: string; control: "column" | "remove" } | "add";

function focusIn(popup: HTMLElement | null, target: FocusTarget) {
  if (target === "add") {
    popup?.querySelector<HTMLElement>("[data-sort-add]")?.focus();

    return;
  }
  const rule = Array.from(
    popup?.querySelectorAll<HTMLElement>("[data-sort-rule]") ?? [],
  ).find((item) => item.getAttribute("data-sort-rule") === target.rule);
  rule?.querySelector<HTMLElement>(`[data-sort-${target.control}]`)?.focus();
}

interface SortRuleProps {
  sort: ColumnSort;
  index: number;
  options: ColumnOption[];
  label: string;
  movable: boolean;
  onChange: (next: ColumnSort) => void;
  onRemove: () => void;
}

// One rule: a drag handle, the column, its direction and a remove button.
function SortRule({
  sort,
  index,
  options,
  label,
  movable,
  onChange,
  onRemove,
}: SortRuleProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    isDragging,
  } = useSortable({ id: sort.id, disabled: !movable });
  // A rule's own column stays listed even when it no longer could be picked.
  const items = options.some((option) => option.value === sort.id)
    ? options
    : [{ value: sort.id, label }, ...options];

  return (
    <li
      ref={setNodeRef}
      data-sort-rule={sort.id}
      data-dragging={isDragging || undefined}
      style={{ "--dt-sort-y": `${transform?.y ?? 0}px` } as React.CSSProperties}
      className={cn(
        "flex translate-y-(--dt-sort-y) items-center gap-2",
        isDragging
          ? "relative z-10 opacity-80"
          : "transition-transform motion-reduce:transition-none",
      )}
    >
      <Button
        ref={setActivatorNodeRef}
        variant="ghost"
        size="icon-sm"
        disabled={!movable}
        className="cursor-grab touch-none text-muted-foreground"
        {...attributes}
        {...listeners}
      >
        <IconPlaceholder
          lucide="GripVerticalIcon"
          hugeicons="DragDropVerticalIcon"
          phosphor="DotsSixVerticalIcon"
          tabler="IconGripVertical"
          remixicon="RiDraggable"
        />
        <span className="sr-only">{`Reorder sort by ${label}`}</span>
      </Button>
      <Select
        items={items}
        value={sort.id}
        onValueChange={(value) => value && onChange({ ...sort, id: value })}
      >
        <SelectTrigger
          size="sm"
          data-sort-column=""
          aria-label={`Sort ${index + 1} column`}
          className="w-36"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {items.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Select
        items={DIRECTIONS}
        value={sort.desc ? "desc" : "asc"}
        onValueChange={(value) =>
          value && onChange({ ...sort, desc: value === "desc" })
        }
      >
        <SelectTrigger
          size="sm"
          aria-label={`Sort ${index + 1} direction`}
          className="w-24"
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {DIRECTIONS.map((direction) => (
              <SelectItem key={direction.value} value={direction.value}>
                {direction.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      <Button
        variant="ghost"
        size="icon-sm"
        data-sort-remove=""
        onClick={onRemove}
      >
        <IconPlaceholder
          lucide="XIcon"
          hugeicons="Cancel01Icon"
          phosphor="XIcon"
          tabler="IconX"
          remixicon="RiCloseLine"
        />
        <span className="sr-only">{`Remove sort by ${label}`}</span>
      </Button>
    </li>
  );
}

// A Sort button counting the rules; its popover lists them by priority, each with a column,
// a direction, remove and a drag (or keyboard) handle, then Add sort and Reset sorting.
function DataTableSortMenu<
  TFeatures extends DataTableRequires<"rowSortingFeature">,
  TData extends RowData,
>({
  table: source,
  label = "Sort",
  align = "start",
  className,
  ...props
}: DataTableSortMenuProps<TFeatures, TData>) {
  const table = asDataTable(source);
  const popupRef = React.useRef<HTMLDivElement>(null);
  // Each focus request is a new object answered once: an effect run again (a shown Activity)
  // moves nothing, and the same place asked twice is still reached.
  const [focusRequest, setFocusRequest] = React.useState<{
    target: FocusTarget;
  }>();
  const answered = React.useRef<{ target: FocusTarget }>(undefined);
  const titleId = React.useId();
  const dndId = React.useId();
  // Where the dragged rule was last said to be: its own place is not news right after pick-up.
  const spokenOver = React.useRef<UniqueIdentifier | null>(null);
  // While a rule is moved, Escape cancels the move and leaves the popover open.
  const dragging = React.useRef(false);
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // Focus moves in the commit that draws the change: left lost when its button is removed,
  // it is taken a frame later by the popover itself.
  React.useLayoutEffect(() => {
    if (!focusRequest || focusRequest === answered.current) return;
    answered.current = focusRequest;
    focusIn(popupRef.current, focusRequest.target);
  }, [focusRequest]);

  return (
    <table.Subscribe selector={sortingOf}>
      {(sorting) => {
        const limit = ruleLimit(table);
        const next = offeredColumns(table, sorting, undefined)[0];
        const canAdd = sorting.length < limit && Boolean(next);
        const position = (id: UniqueIdentifier | undefined) =>
          sorting.findIndex((sort) => sort.id === id) + 1;

        const announcements: Announcements = {
          onDragStart: ({ active }) => {
            spokenOver.current = active.id;

            return `Picked up sort by ${labelOf(table, active.id)}, at position ${position(active.id)} of ${sorting.length}.`;
          },
          onDragOver: ({ active, over }) => {
            if (!over || over.id === spokenOver.current) return undefined;
            spokenOver.current = over.id;

            return `Sort by ${labelOf(table, active.id)} moved to position ${position(over.id)} of ${sorting.length}.`;
          },
          onDragEnd: ({ active, over }) =>
            over
              ? `Sort by ${labelOf(table, active.id)} dropped at position ${position(over.id)} of ${sorting.length}.`
              : undefined,
          onDragCancel: ({ active }) =>
            `Reordering cancelled; sort by ${labelOf(table, active.id)} stays at position ${position(active.id)}.`,
        };

        function add() {
          if (!next) return;
          table.setSorting((old) => [
            ...old,
            { id: next.id, desc: next.getFirstSortDir() === "desc" },
          ]);
          setFocusRequest({ target: { rule: next.id, control: "column" } });
        }

        function change(index: number, rule: ColumnSort) {
          const renamed = sorting[index]?.id !== rule.id;
          table.setSorting((old) =>
            old.map((sort, at) => (at === index ? rule : sort)),
          );
          if (renamed) {
            setFocusRequest({ target: { rule: rule.id, control: "column" } });
          }
        }

        // Focus goes to the next rule's remove button, the previous one's, or Add sort.
        function remove(index: number) {
          const after = sorting[index + 1] ?? sorting[index - 1];
          table.setSorting((old) => old.filter((_, at) => at !== index));
          setFocusRequest({
            target: after ? { rule: after.id, control: "remove" } : "add",
          });
        }

        function reset() {
          table.resetSorting(true);
          setFocusRequest({ target: "add" });
        }

        function settle() {
          setTimeout(() => {
            dragging.current = false;
          });
        }

        function onDragEnd({ active, over }: DragEndEvent) {
          if (!over || active.id === over.id) return;
          table.setSorting((old) => {
            const from = old.findIndex((sort) => sort.id === active.id);
            const to = old.findIndex((sort) => sort.id === over.id);

            return from < 0 || to < 0 ? old : arrayMove(old, from, to);
          });
        }

        return (
          <Popover
            onOpenChange={(open, details) => {
              // The key goes on to dnd-kit's listener on the document, which cancels the move.
              if (
                !open &&
                dragging.current &&
                details.reason === "escape-key"
              ) {
                details.cancel();
                details.allowPropagation();

                return;
              }
              // A move cut short by the popover closing never reports its end.
              dragging.current = false;
            }}
          >
            <PopoverTrigger
              render={<Button variant="outline" size="sm" />}
              data-slot="data-table-sort-menu"
              className={className}
              {...props}
            >
              <IconPlaceholder
                lucide="ArrowUpDownIcon"
                hugeicons="ArrowUpDownIcon"
                phosphor="ArrowsDownUpIcon"
                tabler="IconArrowsSort"
                remixicon="RiArrowUpDownLine"
                data-icon="inline-start"
              />
              {label}
              {sorting.length > 0 && (
                <Badge variant="secondary">
                  {sorting.length}
                  <span className="sr-only">
                    {sorting.length === 1 ? " rule" : " rules"}
                  </span>
                </Badge>
              )}
            </PopoverTrigger>
            <PopoverContent ref={popupRef} align={align} className="w-auto">
              <PopoverHeader>
                <PopoverTitle id={titleId}>Sort by</PopoverTitle>
                {sorting.length === 0 && (
                  <PopoverDescription>
                    No sorting applied. Add a sort to order rows by a column.
                  </PopoverDescription>
                )}
              </PopoverHeader>
              <DndContext
                id={dndId}
                sensors={sensors}
                collisionDetection={closestCenter}
                modifiers={[restrictToVerticalAxis, restrictToParentElement]}
                accessibility={{
                  announcements,
                  screenReaderInstructions: {
                    draggable:
                      "To reorder a sort, press space or enter to pick it up, the arrow keys to move it, space or enter to drop it, or escape to cancel.",
                  },
                }}
                onDragStart={() => {
                  dragging.current = true;
                }}
                onDragCancel={settle}
                onDragEnd={(event) => {
                  settle();
                  onDragEnd(event);
                }}
              >
                <SortableContext
                  items={sorting.map((sort) => sort.id)}
                  strategy={verticalListSortingStrategy}
                >
                  {sorting.length > 0 && (
                    <ol
                      aria-labelledby={titleId}
                      className="flex flex-col gap-2"
                    >
                      {sorting.map((sort, index) => (
                        <SortRule
                          key={sort.id}
                          sort={sort}
                          index={index}
                          options={offeredColumns(table, sorting, sort.id).map(
                            (column) => ({
                              value: column.id,
                              label: getColumnLabel(column),
                            }),
                          )}
                          label={labelOf(table, sort.id)}
                          movable={sorting.length > 1}
                          onChange={(rule) => change(index, rule)}
                          onRemove={() => remove(index)}
                        />
                      ))}
                    </ol>
                  )}
                </SortableContext>
              </DndContext>
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  data-sort-add=""
                  disabled={!canAdd}
                  onClick={add}
                >
                  Add sort
                </Button>
                {sorting.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={reset}>
                    Reset sorting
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

export { multiSortFeatures, DataTableSortMenu };

export type { DataTableSortMenuProps };
