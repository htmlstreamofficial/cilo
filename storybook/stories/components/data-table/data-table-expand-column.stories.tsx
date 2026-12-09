import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createExpandColumn,
  DataTableExpandButton,
  expandingFeatures,
} from "@/components/ui/cilo/data-table/data-table-expand-column";

interface Task {
  id: string;
  title: string;
  status: string;
  estimate: number;
  subtasks?: Task[];
}

const TASKS: Task[] = [
  {
    id: "TASK-8782",
    title: "Redesign the billing settings",
    status: "in progress",
    estimate: 13,
    subtasks: [
      {
        id: "TASK-8783",
        title: "Audit the current forms",
        status: "done",
        estimate: 3,
      },
      {
        id: "TASK-8784",
        title: "Build the new plan picker",
        status: "in progress",
        estimate: 8,
        subtasks: [
          {
            id: "TASK-8785",
            title: "Annual price toggle",
            status: "todo",
            estimate: 2,
          },
        ],
      },
    ],
  },
  {
    id: "TASK-7878",
    title: "Move invoices to the new API",
    status: "todo",
    estimate: 5,
    subtasks: [
      {
        id: "TASK-7879",
        title: "Map the old fields",
        status: "todo",
        estimate: 2,
      },
    ],
  },
  {
    id: "TASK-7839",
    title: "Fix the CSV export encoding",
    status: "done",
    estimate: 1,
  },
];

const features = tableFeatures({ ...expandingFeatures });
const taskHelper = createColumnHelper<typeof features, Task>();
const taskColumns = taskHelper.columns([
  createExpandColumn<typeof features, Task>({
    getRowLabel: (row) => row.original.title,
  }),
  taskHelper.accessor("id", { header: "Task" }),
  taskHelper.accessor("title", { header: "Title" }),
  taskHelper.accessor("status", {
    header: "Status",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  taskHelper.accessor("estimate", {
    header: "Points",
    meta: { align: "end" },
  }),
]);

function Tasks({ expandAll }: { expandAll: boolean }) {
  const table = useTable({
    features,
    columns: taskColumns,
    data: TASKS,
    getRowId: (task) => task.id,
    getSubRows: (task) => task.subtasks,
    initialState: { expanded: expandAll ? true : {} },
  });

  return <DataTable table={table} />;
}

interface Payment {
  id: string;
  email: string;
  status: string;
  amount: number;
  note: string;
}

const PAYMENTS: Payment[] = [
  {
    id: "m5gr84i9",
    email: "ken99@example.com",
    status: "success",
    amount: 316,
    note: "Paid by card ending 4242 on the first try.",
  },
  {
    id: "3u1reuv4",
    email: "abe45@example.com",
    status: "success",
    amount: 242,
    note: "",
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    amount: 721,
    note: "Declined twice: insufficient funds. A retry is scheduled for Friday.",
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const paymentHelper = createColumnHelper<typeof features, Payment>();
const paymentColumns = paymentHelper.columns([
  paymentHelper.accessor("email", {
    header: "Email",
    cell: ({ row, getValue }) => (
      <div className="flex items-center gap-2">
        <DataTableExpandButton row={row} label={getValue()} />
        {getValue()}
      </div>
    ),
  }),
  paymentHelper.accessor("status", {
    header: "Status",
    cell: (info) => <span className="capitalize">{info.getValue()}</span>,
  }),
  paymentHelper.accessor("amount", {
    header: "Amount",
    meta: { align: "end" },
    cell: (info) => (
      <span className="font-medium">{money.format(info.getValue())}</span>
    ),
  }),
]);

function Note({ row }: { row: { original: Payment } }) {
  return <p className="text-sm text-muted-foreground">{row.original.note}</p>;
}

// The toggle in the email cell; payments with a note open it in a detail row.
function Payments() {
  const table = useTable({
    features,
    columns: paymentColumns,
    data: PAYMENTS,
    getRowId: (payment) => payment.id,
    getRowCanExpand: (row) => row.original.note !== "",
  });

  return <DataTable table={table} renderSubRow={(row) => <Note row={row} />} />;
}

const meta: Meta<typeof Tasks> = {
  title: "Components/Data Table/Expand Column",
  component: Tasks,
  args: { expandAll: false },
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

// Every level open from the start: the header toggle collapses them all.
export const Expanded: Story = { args: { expandAll: true } };

// Rows open a detail row instead of sub-rows, the toggle placed in a data cell.
export const DetailRows: Story = { render: () => <Payments /> };
