import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableEmptyState,
  DataTableNoResults,
} from "@/components/ui/cilo/data-table/data-table-empty";
import {
  DataTableToolbar,
  filteringFeatures,
} from "@/components/ui/cilo/data-table/data-table-toolbar";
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
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const features = tableFeatures({ ...dataTableMeta, ...filteringFeatures });
const columnHelper = createColumnHelper<typeof features, Payment>();
const columns = columnHelper.columns([
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("status", { header: "Status" }),
  columnHelper.accessor("amount", {
    header: "Amount",
    cell: (info) => money.format(info.getValue()),
    meta: { align: "end" },
  }),
]);

type Variant = "no-match" | "no-results" | "first-use";

function Payments({ variant }: { variant: Variant }) {
  const table = useTable({
    features,
    columns,
    data: variant === "no-match" ? PAYMENTS : [],
    getRowId: (row) => row.id,
    initialState: {
      columnFilters:
        variant === "no-match" ? [{ id: "email", value: "zoe" }] : [],
    },
  });

  return (
    <div className="flex flex-col gap-4">
      <DataTableToolbar
        table={table}
        search={{ columnId: "email", placeholder: "Filter emails..." }}
      />
      <DataTable
        table={table}
        empty={
          variant === "first-use" ? (
            <DataTableEmptyState
              icon={
                <IconPlaceholder
                  lucide="ReceiptIcon"
                  tabler="IconReceipt"
                  hugeicons="Invoice01Icon"
                  phosphor="ReceiptIcon"
                  remixicon="RiReceiptLine"
                />
              }
              title="No payments yet"
              description="Payments you receive will show up here."
            >
              <Button size="sm">Request a payment</Button>
            </DataTableEmptyState>
          ) : (
            <DataTableNoResults table={table} />
          )
        }
      />
    </div>
  );
}

const meta: Meta<typeof Payments> = {
  title: "Components/Data Table/Empty",
  component: Payments,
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

export const NoMatch: Story = { args: { variant: "no-match" } };

export const NoResults: Story = { args: { variant: "no-results" } };

export const FirstUse: Story = { args: { variant: "first-use" } };
