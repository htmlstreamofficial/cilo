"use client";

import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Task = {
  task: string;
  assignee: string;
  status: string;
};

const PEOPLE = [
  { value: "sarah", label: "Sarah Chen" },
  { value: "marc", label: "Marc Rodriguez" },
  { value: "emily", label: "Emily Watson" },
  { value: "david", label: "David Kim" },
];

const TASKS: Task[] = [
  { task: "Design homepage", assignee: "sarah", status: "In Progress" },
  { task: "Implement API", assignee: "marc", status: "Pending" },
  { task: "Write tests", assignee: "emily", status: "Not Started" },
];

const features = tableFeatures({ ...dataTableMeta });

const columnHelper = createColumnHelper<typeof features, Task>();

// An editable cell: each row's assignee is a small Select named after its task.
const columns = columnHelper.columns([
  columnHelper.accessor("task", { header: "Task" }),
  columnHelper.accessor("assignee", {
    header: "Assignee",
    cell: ({ row, getValue }) => (
      <Select
        items={PEOPLE}
        defaultValue={PEOPLE.find((person) => person.value === getValue())}
        itemToStringValue={(person) => person.value}
      >
        <SelectTrigger
          size="sm"
          className="w-40"
          aria-label={`Assignee for ${row.original.task}`}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {PEOPLE.map((person) => (
              <SelectItem key={person.value} value={person}>
                {person.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    ),
  }),
  columnHelper.accessor("status", { header: "Status" }),
]);

function TableWithSelect() {
  const table = useTable(
    {
      features,
      columns,
      data: TASKS,
      getRowId: (task) => task.task,
    },
    () => null,
  );

  return (
    <DataTable
      table={table}
      frame={false}
      tableProps={{ "aria-label": "Task assignees" }}
    />
  );
}

export { TableWithSelect };
