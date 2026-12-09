import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createRowPinColumn,
  rowPinningFeatures,
} from "@/components/ui/cilo/data-table/data-table-row-pinning";
import { dataTableMeta } from "@/components/ui/cilo/data-table/data-table-types";

interface Payment {
  id: string;
  email: string;
  status: string;
  amount: number;
}

const PAYMENTS: Payment[] = [
  {
    id: "m5gr84i9",
    email: "ken99@example.com",
    status: "success",
    amount: 316,
  },
  {
    id: "3u1reuv4",
    email: "Abe45@example.com",
    status: "success",
    amount: 242,
  },
  {
    id: "derv1ws0",
    email: "Monserrat44@example.com",
    status: "processing",
    amount: 837,
  },
  {
    id: "5kma53ae",
    email: "Silas22@example.com",
    status: "success",
    amount: 874,
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    amount: 721,
  },
  {
    id: "p0r8k2wd",
    email: "noah.k@example.com",
    status: "pending",
    amount: 129,
  },
  {
    id: "x7t3m1qa",
    email: "ivy.lane@example.com",
    status: "success",
    amount: 580,
  },
  {
    id: "c9e2v6zh",
    email: "omar.f@example.com",
    status: "processing",
    amount: 412,
  },
];

const features = tableFeatures({ ...rowPinningFeatures, ...dataTableMeta });
const columnHelper = createColumnHelper<typeof features, Payment>();
const amount = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function Payments({ bottom }: { bottom: boolean }) {
  const columns = React.useMemo(
    () =>
      columnHelper.columns([
        createRowPinColumn<typeof features, Payment>({
          getRowLabel: (row) => row.original.email,
          bottom,
        }),
        columnHelper.accessor("status", {
          header: "Status",
          cell: (info) => <span className="capitalize">{info.getValue()}</span>,
        }),
        columnHelper.accessor("email", { header: "Email" }),
        columnHelper.accessor("amount", {
          header: "Amount",
          cell: ({ getValue }) => amount.format(getValue()),
          meta: { align: "end" },
        }),
      ]),
    [bottom],
  );
  const table = useTable({
    features,
    columns,
    data: PAYMENTS,
    getRowId: (row) => row.id,
    initialState: { rowPinning: { top: ["derv1ws0"], bottom: [] } },
  });

  return <DataTable table={table} stickyHeader className="max-h-72" />;
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Row Pinning",
  component: Payments,
  args: { bottom: false },
  decorators: [
    (Story) => (
      <div className="w-full max-w-3xl">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Payments>;

// A pinned row stays under the sticky header while the rest scroll.
export const Default: Story = {};

// A menu pins to the top or the bottom.
export const TopAndBottom: Story = { args: { bottom: true } };
