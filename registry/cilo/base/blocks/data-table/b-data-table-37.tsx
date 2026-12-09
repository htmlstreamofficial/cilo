"use client";

import * as React from "react";
import { arrayMove } from "@dnd-kit/sortable";
import {
  createColumnHelper,
  tableFeatures,
  useTable,
  type Row,
} from "@tanstack/react-table";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Badge } from "@/components/ui/badge";
import { DataTable } from "@/components/ui/cilo/data-table/data-table";
import {
  createDragHandleColumn,
  DataTableDraggableRow,
  DataTableRowDnd,
} from "@/components/ui/cilo/data-table/data-table-row-dnd";

interface Section {
  id: string;
  header: string;
  type: string;
  status: string;
  reviewer: string;
}

// A document outline, after the rows of shadcn's dashboard-01 table.
const SECTIONS: Section[] = [
  {
    id: "1",
    header: "Cover page",
    type: "Cover page",
    status: "Done",
    reviewer: "Eddie Lake",
  },
  {
    id: "2",
    header: "Table of contents",
    type: "Table of contents",
    status: "Done",
    reviewer: "Eddie Lake",
  },
  {
    id: "3",
    header: "Executive summary",
    type: "Narrative",
    status: "Done",
    reviewer: "Jamik Tashpulatov",
  },
  {
    id: "4",
    header: "Technical approach",
    type: "Narrative",
    status: "In process",
    reviewer: "Jamik Tashpulatov",
  },
  {
    id: "5",
    header: "Design",
    type: "Narrative",
    status: "In process",
    reviewer: "Jamik Tashpulatov",
  },
  {
    id: "6",
    header: "Capabilities",
    type: "Narrative",
    status: "In process",
    reviewer: "Emily Whalen",
  },
  {
    id: "7",
    header: "Integration with existing systems",
    type: "Narrative",
    status: "Not started",
    reviewer: "Emily Whalen",
  },
  {
    id: "8",
    header: "Appendix",
    type: "Technical content",
    status: "Not started",
    reviewer: "Eddie Lake",
  },
];

const features = tableFeatures({});

const columnHelper = createColumnHelper<typeof features, Section>();

const columns = columnHelper.columns([
  createDragHandleColumn<typeof features, Section>(),
  columnHelper.accessor("header", {
    header: "Header",
    cell: ({ row }) => (
      <span className="font-medium">{row.original.header}</span>
    ),
  }),
  columnHelper.accessor("type", {
    header: "Section type",
    cell: ({ row }) => <Badge variant="outline">{row.original.type}</Badge>,
  }),
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ row }) => (
      <Badge variant="outline">
        {row.original.status === "Done" ? (
          <IconPlaceholder
            lucide="CircleCheckIcon"
            hugeicons="CheckmarkCircle02Icon"
            phosphor="CheckCircleIcon"
            tabler="IconCircleCheck"
            remixicon="RiCheckboxCircleLine"
          />
        ) : (
          <IconPlaceholder
            lucide="LoaderIcon"
            hugeicons="Loading03Icon"
            phosphor="SpinnerIcon"
            tabler="IconLoader"
            remixicon="RiLoaderLine"
          />
        )}
        {row.original.status}
      </Badge>
    ),
  }),
  columnHelper.accessor("reviewer", { header: "Reviewer" }),
]);

// Names each row in its handle and in the move announcements; module-level, so it stays stable.
function sectionHeader(row: Row<typeof features, Section>) {
  return row.original.header;
}

export interface DraggableRowsTableProps {
  // Hears the sections' ids in their new order after each drop, e.g. to save the outline.
  onReorder?: (ids: string[]) => void;
}

// shadcn's dashboard-01 outline on the data table component: each row moves by its grip with a
// pointer, a finger or the keyboard, and the block moves its rows with arrayMove.
function DraggableRowsTable({ onReorder }: DraggableRowsTableProps) {
  const [sections, setSections] = React.useState(SECTIONS);

  // No selected state: the render reads none, and the parts subscribe to what they draw.
  const table = useTable(
    {
      features,
      columns,
      data: sections,
      getRowId: (section) => section.id,
    },
    () => null,
  );

  return (
    <DataTableRowDnd
      table={table}
      getRowLabel={sectionHeader}
      onReorder={(activeId, overId, ids) => {
        setSections((current) =>
          arrayMove(
            current,
            current.findIndex((section) => section.id === activeId),
            current.findIndex((section) => section.id === overId),
          ),
        );
        onReorder?.(ids);
      }}
    >
      <DataTable table={table} rowComponent={DataTableDraggableRow} />
    </DataTableRowDnd>
  );
}

export { DraggableRowsTable };
