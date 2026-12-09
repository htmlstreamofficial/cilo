import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableFacetedFilter,
  facetedFilter,
  facetedFilterFeatures,
} from "@/components/ui/cilo/data-table/data-table-faceted-filter";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Task {
  id: string;
  title: string;
  status: string;
  priority: string;
}

const TASKS: Task[] = [
  {
    id: "TASK-8782",
    title: "Compress the session cache before the nightly sync",
    status: "in-progress",
    priority: "medium",
  },
  {
    id: "TASK-7878",
    title: "Retry the upload queue when the network comes back",
    status: "backlog",
    priority: "medium",
  },
  {
    id: "TASK-7839",
    title: "Index the audit log by account",
    status: "todo",
    priority: "high",
  },
  {
    id: "TASK-5562",
    title: "Drop the legacy export endpoint",
    status: "backlog",
    priority: "medium",
  },
  {
    id: "TASK-8686",
    title: "Show the sync status in the footer",
    status: "canceled",
    priority: "medium",
  },
  {
    id: "TASK-1280",
    title: "Parse dates in the reviewer's time zone",
    status: "done",
    priority: "high",
  },
  {
    id: "TASK-7262",
    title: "Cap the image size on the profile form",
    status: "done",
    priority: "high",
  },
  {
    id: "TASK-1138",
    title: "Keep the draft when the editor reloads",
    status: "in-progress",
    priority: "medium",
  },
  {
    id: "TASK-7184",
    title: "Translate the empty states",
    status: "todo",
    priority: "low",
  },
  {
    id: "TASK-5160",
    title: "Group notifications by thread",
    status: "in-progress",
    priority: "high",
  },
];

const STATUSES = [
  {
    value: "backlog",
    label: "Backlog",
    icon: (
      <IconPlaceholder
        lucide="CircleHelpIcon"
        tabler="IconHelpCircle"
        hugeicons="HelpCircleIcon"
        phosphor="QuestionIcon"
        remixicon="RiQuestionLine"
        className="text-muted-foreground"
      />
    ),
  },
  {
    value: "todo",
    label: "Todo",
    icon: (
      <IconPlaceholder
        lucide="CircleIcon"
        tabler="IconCircle"
        hugeicons="CircleIcon"
        phosphor="CircleIcon"
        remixicon="RiCircleLine"
        className="text-muted-foreground"
      />
    ),
  },
  {
    value: "in-progress",
    label: "In Progress",
    icon: (
      <IconPlaceholder
        lucide="TimerIcon"
        tabler="IconStopwatch"
        hugeicons="Time04Icon"
        phosphor="TimerIcon"
        remixicon="RiTimerLine"
        className="text-muted-foreground"
      />
    ),
  },
  {
    value: "done",
    label: "Done",
    icon: (
      <IconPlaceholder
        lucide="CircleCheckIcon"
        tabler="IconCircleCheck"
        hugeicons="CheckmarkCircle02Icon"
        phosphor="CheckCircleIcon"
        remixicon="RiCheckboxCircleLine"
        className="text-muted-foreground"
      />
    ),
  },
  {
    value: "canceled",
    label: "Canceled",
    icon: (
      <IconPlaceholder
        lucide="CircleOffIcon"
        tabler="IconCircleOff"
        hugeicons="CancelCircleIcon"
        phosphor="XCircleIcon"
        remixicon="RiCloseCircleLine"
        className="text-muted-foreground"
      />
    ),
  },
];

const PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

const features = tableFeatures({ ...dataTableMeta, ...facetedFilterFeatures });
const columnHelper = createColumnHelper<typeof features, Task>();
const columns = columnHelper.columns([
  columnHelper.accessor("id", { header: "Task" }),
  columnHelper.accessor("title", { header: "Title" }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) =>
      STATUSES.find((status) => status.value === info.getValue())?.label,
    ...facetedFilter({ label: "Status", options: STATUSES }),
  }),
  columnHelper.accessor("priority", {
    header: "Priority",
    cell: (info) =>
      PRIORITIES.find((priority) => priority.value === info.getValue())?.label,
    ...facetedFilter({ label: "Priority", options: PRIORITIES }),
  }),
]);

function Tasks({ data }: { data: Task[] }) {
  const table = useTable({ features, columns, data });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <DataTableFacetedFilter
          column={table.getColumn("status")}
          title="Status"
          options={STATUSES}
        />
        <DataTableFacetedFilter
          column={table.getColumn("priority")}
          title="Priority"
          options={PRIORITIES}
        />
      </div>
      <DataTable table={table} />
    </div>
  );
}

const meta: Meta<typeof Tasks> = {
  title: "Components/Data Table/Faceted Filter",
  component: Tasks,
  args: { data: TASKS },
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

export const Default: Story = {};
