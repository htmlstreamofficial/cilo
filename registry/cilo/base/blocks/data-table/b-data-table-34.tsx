"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type CellContext,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableColumnHeader,
  sortingFeatures,
} from "@/components/ui/cilo/data-table/data-table-column-header";
import {
  facetedFilter,
  facetedFilterFeatures,
} from "@/components/ui/cilo/data-table/data-table-faceted-filter";
import {
  DataTablePagination,
  paginationFeatures,
} from "@/components/ui/cilo/data-table/data-table-pagination";
import {
  DataTableRowActions,
  type DataTableRowAction,
} from "@/components/ui/cilo/data-table/data-table-row-actions";
import {
  createSelectColumn,
  selectionFeatures,
} from "@/components/ui/cilo/data-table/data-table-select-column";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
import {
  dataTableMeta,
  type DataTableColumnOption,
} from "@/components/ui/cilo/data-table/data-table-types";
import {
  DataTableViewOptions,
  visibilityFeatures,
} from "@/components/ui/cilo/data-table/data-table-view-options";

interface Task {
  id: string;
  title: string;
  status: string;
  label: string;
  priority: string;
}

// The first 20 of shadcn's tasks example, two pages at the default page size.
const TASKS: Task[] = [
  {
    id: "TASK-8782",
    title:
      "You can't compress the program without quantifying the open-source SSD pixel!",
    status: "in progress",
    label: "documentation",
    priority: "medium",
  },
  {
    id: "TASK-7878",
    title:
      "Try to calculate the EXE feed, maybe it will index the multi-byte pixel!",
    status: "backlog",
    label: "documentation",
    priority: "medium",
  },
  {
    id: "TASK-7839",
    title: "We need to bypass the neural TCP card!",
    status: "todo",
    label: "bug",
    priority: "high",
  },
  {
    id: "TASK-5562",
    title:
      "The SAS interface is down, bypass the open-source pixel so we can back up the PNG bandwidth!",
    status: "backlog",
    label: "feature",
    priority: "medium",
  },
  {
    id: "TASK-8686",
    title:
      "I'll parse the wireless SSL protocol, that should driver the API panel!",
    status: "canceled",
    label: "feature",
    priority: "medium",
  },
  {
    id: "TASK-1280",
    title:
      "Use the digital TLS panel, then you can transmit the haptic system!",
    status: "done",
    label: "bug",
    priority: "high",
  },
  {
    id: "TASK-7262",
    title:
      "The UTF8 application is down, parse the neural bandwidth so we can back up the PNG firewall!",
    status: "done",
    label: "feature",
    priority: "high",
  },
  {
    id: "TASK-1138",
    title:
      "Generating the driver won't do anything, we need to quantify the 1080p SMTP bandwidth!",
    status: "in progress",
    label: "feature",
    priority: "medium",
  },
  {
    id: "TASK-7184",
    title: "We need to program the back-end THX pixel!",
    status: "todo",
    label: "feature",
    priority: "low",
  },
  {
    id: "TASK-5160",
    title:
      "Calculating the bus won't do anything, we need to navigate the back-end JSON protocol!",
    status: "in progress",
    label: "documentation",
    priority: "high",
  },
  {
    id: "TASK-5618",
    title:
      "Generating the driver won't do anything, we need to index the online SSL application!",
    status: "done",
    label: "documentation",
    priority: "medium",
  },
  {
    id: "TASK-6699",
    title:
      "I'll transmit the wireless JBOD capacitor, that should hard drive the SSD feed!",
    status: "backlog",
    label: "documentation",
    priority: "medium",
  },
  {
    id: "TASK-2858",
    title: "We need to override the online UDP bus!",
    status: "backlog",
    label: "bug",
    priority: "medium",
  },
  {
    id: "TASK-9864",
    title:
      "I'll reboot the 1080p FTP panel, that should matrix the HEX hard drive!",
    status: "done",
    label: "bug",
    priority: "high",
  },
  {
    id: "TASK-8404",
    title: "We need to generate the virtual HEX alarm!",
    status: "in progress",
    label: "bug",
    priority: "low",
  },
  {
    id: "TASK-5365",
    title:
      "Backing up the pixel won't do anything, we need to transmit the primary IB array!",
    status: "in progress",
    label: "documentation",
    priority: "low",
  },
  {
    id: "TASK-1780",
    title:
      "The CSS feed is down, index the bluetooth transmitter so we can compress the CLI protocol!",
    status: "todo",
    label: "documentation",
    priority: "high",
  },
  {
    id: "TASK-6938",
    title:
      "Use the redundant SCSI application, then you can hack the optical alarm!",
    status: "todo",
    label: "documentation",
    priority: "high",
  },
  {
    id: "TASK-9885",
    title: "We need to compress the auxiliary VGA driver!",
    status: "backlog",
    label: "bug",
    priority: "high",
  },
  {
    id: "TASK-3216",
    title:
      "Transmitting the transmitter won't do anything, we need to compress the virtual HDD sensor!",
    status: "backlog",
    label: "documentation",
    priority: "medium",
  },
];

const LABELS = [
  { value: "bug", label: "Bug" },
  { value: "feature", label: "Feature" },
  { value: "documentation", label: "Documentation" },
];

const STATUSES: DataTableColumnOption[] = [
  {
    value: "backlog",
    label: "Backlog",
    icon: (
      <IconPlaceholder
        lucide="CircleHelpIcon"
        hugeicons="HelpCircleIcon"
        phosphor="QuestionIcon"
        tabler="IconHelpCircle"
        remixicon="RiQuestionLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "todo",
    label: "Todo",
    icon: (
      <IconPlaceholder
        lucide="CircleIcon"
        hugeicons="CircleIcon"
        phosphor="CircleIcon"
        tabler="IconCircle"
        remixicon="RiCircleLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "in progress",
    label: "In Progress",
    icon: (
      <IconPlaceholder
        lucide="TimerIcon"
        hugeicons="Time04Icon"
        phosphor="TimerIcon"
        tabler="IconStopwatch"
        remixicon="RiTimerLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "done",
    label: "Done",
    icon: (
      <IconPlaceholder
        lucide="CircleCheckIcon"
        hugeicons="CheckmarkCircle02Icon"
        phosphor="CheckCircleIcon"
        tabler="IconCircleCheck"
        remixicon="RiCheckboxCircleLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "canceled",
    label: "Canceled",
    icon: (
      <IconPlaceholder
        lucide="CircleOffIcon"
        hugeicons="CancelCircleIcon"
        phosphor="XCircleIcon"
        tabler="IconCircleOff"
        remixicon="RiCloseCircleLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
];

const PRIORITIES: DataTableColumnOption[] = [
  {
    value: "low",
    label: "Low",
    icon: (
      <IconPlaceholder
        lucide="ArrowDownIcon"
        hugeicons="ArrowDown01Icon"
        phosphor="ArrowDownIcon"
        tabler="IconArrowDown"
        remixicon="RiArrowDownLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "medium",
    label: "Medium",
    icon: (
      <IconPlaceholder
        lucide="ArrowRightIcon"
        hugeicons="ArrowRight01Icon"
        phosphor="ArrowRightIcon"
        tabler="IconArrowRight"
        remixicon="RiArrowRightLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
  {
    value: "high",
    label: "High",
    icon: (
      <IconPlaceholder
        lucide="ArrowUpIcon"
        hugeicons="ArrowUp01Icon"
        phosphor="ArrowUpIcon"
        tabler="IconArrowUp"
        remixicon="RiArrowUpLine"
        className="size-4 text-muted-foreground"
      />
    ),
  },
];

// The component's fragments: the stock v9 features and row models its parts need.
const features = tableFeatures({
  ...dataTableMeta,
  ...selectionFeatures,
  ...sortingFeatures,
  ...visibilityFeatures,
  ...paginationFeatures,
  ...facetedFilterFeatures,
  ...filteringFeatures,
});

const columnHelper = createColumnHelper<typeof features, Task>();

// The row menu's commands, by what onTaskAction is told.
type TaskAction = "edit" | "copy" | "favorite" | "delete";

// What the cells read from the owner: the label picked in a row's menu by task id, and
// the seam each command reports to.
interface TasksContextValue {
  labels: Record<string, string>;
  setLabel: (taskId: string, label: string) => void;
  onTaskAction?: (action: TaskAction, task: Task) => void;
}

const TasksContext = React.createContext<TasksContextValue>({
  labels: {},
  setLabel: () => undefined,
});

type TaskCell = CellContext<typeof features, Task, unknown>;

// The title with its label badge: the label picked in the row menu, else the task's own.
function TitleCell({ row }: TaskCell) {
  const { labels } = React.useContext(TasksContext);
  const value = labels[row.id] ?? row.original.label;
  const label = LABELS.find((item) => item.value === value);

  return (
    <div className="flex gap-2">
      {label && <Badge variant="outline">{label.label}</Badge>}
      <span className="max-w-lg truncate font-medium">
        {row.getValue("title")}
      </span>
    </div>
  );
}

// The row menu, its commands reported with the row's task; a new owner callback reaches it
// through context, so the trigger and an open menu stay as they are.
function ActionsCell({ row }: TaskCell) {
  const { labels, setLabel, onTaskAction } = React.useContext(TasksContext);
  const run = (action: TaskAction) => () =>
    onTaskAction?.(action, row.original);
  const actions: DataTableRowAction<typeof features, Task>[] = [
    {
      type: "group",
      actions: [
        { label: "Edit", onSelect: run("edit") },
        { label: "Make a copy", onSelect: run("copy") },
        { label: "Favorite", onSelect: run("favorite") },
      ],
    },
    { type: "separator" },
    {
      type: "radio",
      label: "Labels",
      value: () => labels[row.id] ?? row.original.label,
      options: LABELS,
      onValueChange: (_, value) => setLabel(row.id, value),
    },
    { type: "separator" },
    {
      type: "group",
      actions: [
        {
          label: "Delete",
          variant: "destructive",
          shortcut: "⌘⌫",
          onSelect: run("delete"),
        },
      ],
    },
  ];

  return (
    <DataTableRowActions row={row} actions={actions} label={row.original.id} />
  );
}

const columns = columnHelper.columns([
  createSelectColumn<typeof features, Task>({
    getRowLabel: (row) => `Select ${row.original.id}`,
  }),
  columnHelper.accessor("id", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Task" />
    ),
    cell: ({ row }) => <div className="w-20">{row.getValue("id")}</div>,
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("title", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Title" />
    ),
    cell: TitleCell,
    meta: { label: "Title" },
  }),
  columnHelper.accessor("status", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      const status = STATUSES.find(
        (item) => item.value === row.getValue("status"),
      );
      if (!status) return null;

      return (
        <div className="flex w-24 items-center gap-2">
          {status.icon}
          <span>{status.label}</span>
        </div>
      );
    },
    ...facetedFilter({ label: "Status", options: STATUSES }),
  }),
  columnHelper.accessor("priority", {
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Priority" />
    ),
    cell: ({ row }) => {
      const priority = PRIORITIES.find(
        (item) => item.value === row.getValue("priority"),
      );
      if (!priority) return null;

      return (
        <div className="flex items-center gap-2">
          {priority.icon}
          <span>{priority.label}</span>
        </div>
      );
    },
    ...facetedFilter({ label: "Priority", options: PRIORITIES }),
  }),
  columnHelper.display({
    id: "actions",
    enableSorting: false,
    enableHiding: false,
    cell: ActionsCell,
  }),
]);

// shadcn's tasks example on the data table component: search, faceted filters, sortable headers,
// column toggles, selection, row actions and paging, with the table's state in useTable.
function TasksTable({
  onAddTask,
  onTaskAction,
}: {
  // Add Task's stand-in: opening a form for a new task is the app's.
  onAddTask?: () => void;
  // A row menu command picked for a task; the table changes nothing itself.
  onTaskAction?: (action: TaskAction, task: Task) => void;
}) {
  const [labels, setLabels] = React.useState<Record<string, string>>({});
  // Read by the title and actions cells; a change reaches them even where rows are memoised.
  const tasks = React.useMemo<TasksContextValue>(
    () => ({
      labels,
      setLabel: (taskId, label) =>
        setLabels((current) => ({ ...current, [taskId]: label })),
      onTaskAction,
    }),
    [labels, onTaskAction],
  );

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: TASKS,
      getRowId: (task) => task.id,
      enableRowSelection: true,
    },
    () => null,
  );

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "title", placeholder: "Filter tasks..." }}
        actions={
          <>
            <DataTableViewOptions table={table} />
            <Button size="sm" onClick={onAddTask}>
              Add Task
            </Button>
          </>
        }
      />
      <TasksContext.Provider value={tasks}>
        <DataTable table={table} />
      </TasksContext.Provider>
      <DataTablePagination table={table} />
    </div>
  );
}

export { TasksTable, type Task, type TaskAction };
