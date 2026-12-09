import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  columnPinningFeature,
  columnSizingFeature,
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  DataTable,
  DataTableHeader,
} from "@/components/ui/cilo/data-table/data-table";
import { DataTableSkeleton } from "@/components/ui/cilo/data-table/data-table-skeleton";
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
    email: "abe45@example.com",
    status: "success",
    amount: 242,
  },
  {
    id: "derv1ws0",
    email: "monserrat44@example.com",
    status: "processing",
    amount: 837,
  },
  {
    id: "5kma53ae",
    email: "silas22@example.com",
    status: "success",
    amount: 874,
  },
  {
    id: "bhqecj4p",
    email: "carmella@example.com",
    status: "failed",
    amount: 721,
  },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: "Status",
    cell: (info) => <Badge variant="outline">{info.getValue()}</Badge>,
    meta: { skeleton: <Skeleton className="h-5 w-20 rounded-full" /> },
  }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => money.format(info.getValue()),
    meta: {
      align: "end",
      skeleton: <Skeleton className="ms-auto h-4 w-16" />,
    },
  }),
]);

// The page a server would send after a pause.
function fetchPayments(): Promise<Payment[]> {
  return new Promise((resolve) => setTimeout(() => resolve(PAYMENTS), 1200));
}

function Payments({ loading, rows }: { loading: boolean; rows?: number }) {
  const table = useTable({
    features,
    columns,
    data: loading ? [] : PAYMENTS,
  });

  return (
    <DataTable table={table}>
      <DataTableHeader />
      {loading ? <DataTableSkeleton rows={rows} /> : null}
    </DataTable>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Skeleton",
  component: Payments,
  args: { loading: true, rows: 5 },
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

export const Default: Story = {};

// A manual table owns its fetch and shows the skeleton body until the page arrives.
function Fetched() {
  const [data, setData] = React.useState<Payment[] | null>(null);
  const table = useTable({ features, columns, data: data ?? [] });

  const load = React.useCallback(() => {
    setData(null);
    void fetchPayments().then(setData);
  }, []);

  React.useEffect(load, [load]);

  return (
    <div className="flex flex-col gap-4">
      <Button
        variant="outline"
        className="self-start"
        disabled={!data}
        onClick={load}
      >
        Reload
      </Button>
      {data ? (
        <DataTable table={table} />
      ) : (
        <DataTable table={table}>
          <DataTableHeader />
          <DataTableSkeleton rows={PAYMENTS.length} />
        </DataTable>
      )}
    </div>
  );
}

export const WhileFetching: StoryObj<typeof Fetched> = {
  render: () => <Fetched />,
};

// Placeholders under pinned columns stay at their heads' edges while the rest scrolls sideways.
const pinnedFeatures = tableFeatures({
  ...dataTableMeta,
  columnPinningFeature,
  columnSizingFeature,
});
const pinnedHelper = createColumnHelper<typeof pinnedFeatures, Payment>();
const pinnedColumns = pinnedHelper.columns([
  pinnedHelper.accessor("status", {
    header: "Status",
    size: 120,
    meta: { skeleton: <Skeleton className="h-5 w-20 rounded-full" /> },
  }),
  pinnedHelper.accessor("id", { header: "Reference", size: 160 }),
  pinnedHelper.accessor("email", { header: "Email", size: 260 }),
  pinnedHelper.accessor("amount", {
    header: "Amount",
    size: 120,
    meta: {
      align: "end",
      skeleton: <Skeleton className="ms-auto h-4 w-16" />,
    },
  }),
]);

function PinnedLoading() {
  const table = useTable({
    features: pinnedFeatures,
    columns: pinnedColumns,
    data: [],
    initialState: { columnPinning: { start: ["status"], end: ["amount"] } },
  });

  return (
    <div className="max-w-md">
      <DataTable table={table}>
        <DataTableHeader />
        <DataTableSkeleton />
      </DataTable>
    </div>
  );
}

export const PinnedColumns: StoryObj<typeof PinnedLoading> = {
  render: () => <PinnedLoading />,
};
