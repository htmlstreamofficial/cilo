"use client";

import * as React from "react";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type ColumnVisibilityState,
} from "@tanstack/react-table";

import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  DataTableViewOptions,
  visibilityFeatures,
} from "@/components/ui/cilo/data-table/data-table-view-options";

type Member = {
  name: string;
  email: string;
  role: string;
  team: string;
};

const MEMBERS: Member[] = [
  {
    name: "Sarah Chen",
    email: "sarah.chen@acme.com",
    role: "Admin",
    team: "Design",
  },
  {
    name: "Marc Rodriguez",
    email: "marc.rodriguez@acme.com",
    role: "User",
    team: "Platform",
  },
  {
    name: "Emily Watson",
    email: "emily.watson@acme.com",
    role: "User",
    team: "Support",
  },
];

const features = tableFeatures({ ...visibilityFeatures });

const columnHelper = createColumnHelper<typeof features, Member>();

// The name column identifies each row, so it cannot be hidden.
const columns = columnHelper.columns([
  columnHelper.accessor("name", { header: "Name", enableHiding: false }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("role", { header: "Role" }),
  columnHelper.accessor("team", { header: "Team" }),
]);

// The guide's column toggle: a DropdownMenu of checkbox items, one per hideable column.
function ColumnVisibilityTable() {
  const [columnVisibility, setColumnVisibility] =
    React.useState<ColumnVisibilityState>({});

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      data: MEMBERS,
      columns,
      state: { columnVisibility },
      onColumnVisibilityChange: setColumnVisibility,
    },
    () => null,
  );

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTableViewOptions table={table} />
      <DataTable table={table} tableProps={{ "aria-label": "Team members" }} />
    </div>
  );
}

export { ColumnVisibilityTable };
