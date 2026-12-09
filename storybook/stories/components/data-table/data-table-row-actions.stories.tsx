import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createActionsColumn,
  type DataTableRowAction,
  type DataTableRowActionItem,
} from "@/components/ui/cilo/data-table/data-table-row-actions";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Task {
  id: string;
  title: string;
  label: string;
  done: boolean;
}

const TASKS: Task[] = [
  {
    id: "TASK-8782",
    title:
      "You can't compress the program without quantifying the open-source SSD pixel!",
    label: "documentation",
    done: false,
  },
  {
    id: "TASK-7878",
    title:
      "Try to calculate the EXE feed, maybe it will index the multi-byte pixel!",
    label: "documentation",
    done: false,
  },
  {
    id: "TASK-7839",
    title: "We need to bypass the neural TCP card!",
    label: "bug",
    done: true,
  },
  {
    id: "TASK-5562",
    title:
      "The SAS interface is down, bypass the open-source pixel so we can back up the PNG bandwidth!",
    label: "feature",
    done: false,
  },
];

const LABELS = [
  { value: "bug", label: "Bug" },
  { value: "feature", label: "Feature" },
  { value: "documentation", label: "Documentation" },
];

const features = tableFeatures({ ...dataTableMeta });
const columnHelper = createColumnHelper<typeof features, Task>();

function Tasks({ grouped, slow }: { grouped: boolean; slow: boolean }) {
  const [data, setData] = React.useState(TASKS);
  const [last, setLast] = React.useState("Nothing yet");
  // Built once: the menu reads each row, so a changed row keeps an open menu open.
  const columns = React.useMemo(() => {
    const run = (what: string) => (row: { id: string }) =>
      setLast(`${what} ${row.id}`);
    const commands: DataTableRowActionItem<typeof features, Task>[] = [
      { label: "Open", onSelect: run("Opened") },
      { label: "Edit", onSelect: run("Edit") },
      { label: "Make a copy", onSelect: run("Copy") },
      {
        label: "Mark as done",
        onSelect: (row) => {
          setData((rows) =>
            rows.map((task) =>
              task.id === row.id ? { ...task, done: true } : task,
            ),
          );
          setLast(`Done ${row.id}`);
        },
        disabled: (row) => row.original.done,
      },
    ];
    const actions: DataTableRowAction<typeof features, Task>[] = [
      grouped
        ? { type: "group", label: "Task", actions: commands }
        : { type: "group", actions: commands },
      { type: "separator" },
      {
        type: "radio",
        label: "Labels",
        value: (row) => row.original.label,
        options: LABELS,
        onValueChange: (row, label) =>
          setData((rows) =>
            rows.map((task) =>
              task.id === row.id ? { ...task, label } : task,
            ),
          ),
      },
      { type: "separator" },
      {
        label: "Delete",
        variant: "destructive",
        shortcut: "⌘⌫",
        onSelect: (row) => {
          const remove = () => {
            setData((rows) => rows.filter((task) => task.id !== row.id));
            setLast(`Deleted ${row.id}`);
          };
          if (!slow) return remove();
          setLast(`Deleting ${row.id}`);
          setTimeout(remove, 1000);
        },
      },
    ];

    return columnHelper.columns([
      columnHelper.accessor("id", { header: "Task" }),
      columnHelper.accessor("label", {
        header: "Label",
        cell: (info) => <span className="capitalize">{info.getValue()}</span>,
      }),
      columnHelper.accessor("title", {
        header: "Title",
        cell: (info) => (
          <span className="block max-w-96 truncate">{info.getValue()}</span>
        ),
      }),
      createActionsColumn<typeof features, Task>({
        actions,
        getRowLabel: (row) => row.original.id,
      }),
    ]);
  }, [grouped, slow]);
  const table = useTable({
    features,
    columns,
    data,
    getRowId: (row) => row.id,
  });

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTable
        table={table}
        onRowClick={(row) => setLast(`Opened ${row.original.id}`)}
      />
      <p className="text-sm text-muted-foreground">Last action: {last}</p>
    </div>
  );
}

const meta: Meta<typeof Tasks> = {
  title: "Components/Data Table/Row Actions",
  component: Tasks,
  args: { grouped: false, slow: false },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Tasks>;

// shadcn's tasks example menu; a row click opens the row as the menu's Open does, a click in
// the menu never reaches the row.
export const Default: Story = {};

// The commands under a Task heading.
export const Grouped: Story = { args: { grouped: true } };

// Delete answers a second later, as a server does: focus still moves to the next row's menu.
export const SlowDelete: Story = { args: { slow: true } };
