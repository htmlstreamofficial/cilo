"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

type Status = "completed" | "in-progress" | "pending";
type Priority = "high" | "medium" | "low";

type Task = { task: string; status: Status; priority: Priority };

const TASKS: Task[] = [
  { task: "Design homepage", status: "completed", priority: "high" },
  { task: "Implement API", status: "in-progress", priority: "medium" },
  { task: "Write tests", status: "pending", priority: "low" },
];

// Stock Badge has no status variants: an outline badge keeps foreground text and
// a dot from the status tokens the item declares carries the color.
type Dot = "success" | "warning" | "info";

const STATUS: Record<Status, { label: string; dot?: Dot }> = {
  completed: { label: "Completed", dot: "success" },
  "in-progress": { label: "In Progress", dot: "warning" },
  pending: { label: "Pending" },
};

const PRIORITY: Record<Priority, { label: string; dot?: Dot }> = {
  high: { label: "High", dot: "info" },
  medium: { label: "Medium" },
  low: { label: "Low" },
};

function StatusBadge({ label, dot }: { label: string; dot?: Dot }) {
  return (
    <Badge variant={dot ? "outline" : "secondary"}>
      {dot && (
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 rounded-full",
            dot === "success" && "bg-success",
            dot === "warning" && "bg-warning",
            dot === "info" && "bg-info",
          )}
        />
      )}
      {label}
    </Badge>
  );
}

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Task>();

const columns = columnHelper.columns([
  columnHelper.accessor("task", { header: "Task" }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => <StatusBadge {...STATUS[getValue()]} />,
  }),
  columnHelper.accessor("priority", {
    header: "Priority",
    meta: { align: "end" },
    cell: ({ getValue }) => <StatusBadge {...PRIORITY[getValue()]} />,
  }),
]);

function TableWithBadges() {
  const table = useTable({ features, data: TASKS, columns }, () => null);

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Tasks" }}
    />
  );
}

export { TableWithBadges };
