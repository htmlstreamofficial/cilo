"use client";

import * as React from "react";

import {
  Tree,
  TreeItem,
  TreeItemGuides,
  TreeItemIndicator,
  TreeItemLabel,
  TreeItemStatus,
  useTreeView,
  type TreeItems,
  type TreeLabels,
} from "@/components/ui/cilo/tree/tree";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Snapshot = "today" | "2026-01-01";

type Person = { id: string; name: string; title: string; manages?: true };

type Role = { title: string };

type LoadTeam = (
  managerId: string,
  context: { asOf: Snapshot; signal: AbortSignal },
) => Promise<Person[]>;

const SNAPSHOTS: { value: Snapshot; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "2026-01-01", label: "1 Jan 2026" },
];

// Only the chief executive is known up front; every manager's team loads when their row opens.
const ROOT: TreeItems<Role> = {
  root: { name: "", children: ["amara"] },
  amara: {
    name: "Amara Okafor",
    folder: true,
    data: { title: "Chief Executive" },
  },
};

const DEFAULT_EXPANDED = ["amara", "daniel"];

// Short, as the status beside the label does not shrink at phone width.
const LABELS: Partial<TreeLabels> = {
  failed: "Couldn't load.",
  loadFailed: (name) => `Couldn't load ${name}'s team`,
  emptyBranch: (name) => `${name} has no reports yet`,
};

const LOAD_DELAY_MS = 600;

// The stand-in fails this manager's first load, so the Retry route can be seen.
const FLAKY_MANAGER = "samuel";

const LEADERSHIP: Person[] = [
  {
    id: "daniel",
    name: "Daniel Reyes",
    title: "VP Engineering",
    manages: true,
  },
  { id: "hannah", name: "Hannah Kim", title: "VP Sales", manages: true },
  {
    id: "samuel",
    name: "Samuel Osei",
    title: "Head of Field Operations",
    manages: true,
  },
  { id: "lucy", name: "Lucy Grant", title: "Executive Assistant" },
];

const SALES: Person[] = [
  { id: "marco", name: "Marco Bianchi", title: "Account Executive" },
  {
    id: "grace",
    name: "Grace Liu",
    title: "Sales Development Representative",
  },
];

const FIELD: Person[] = [
  { id: "ines", name: "Ines Duarte", title: "Field Technician" },
  { id: "pieter", name: "Pieter de Vries", title: "Field Technician" },
];

const MEI: Person = {
  id: "mei",
  name: "Mei Lin",
  title: "Engineering Manager, Platform",
  manages: true,
};
const PRIYA: Person = {
  id: "priya",
  name: "Priya Nair",
  title: "Engineering Manager, Mobile",
  manages: true,
};
const ELENA: Person = {
  id: "elena",
  name: "Elena Petrova",
  title: "Staff Engineer",
};
const TOMAS: Person = {
  id: "tomas",
  name: "Tomás Ortega",
  title: "Senior Engineer",
};
const AISHA: Person = { id: "aisha", name: "Aisha Bello", title: "Engineer" };

// What the directory answered on each date.
const TEAMS: Record<Snapshot, Record<string, Person[]>> = {
  today: {
    amara: LEADERSHIP,
    daniel: [MEI, PRIYA, ELENA],
    mei: [
      TOMAS,
      AISHA,
      { id: "jonas", name: "Jonas Weber", title: "Site Reliability Engineer" },
    ],
    priya: [
      { id: "kofi", name: "Kofi Mensah", title: "iOS Engineer" },
      { id: "sara", name: "Sara Lindqvist", title: "Android Engineer" },
    ],
    hannah: SALES,
    samuel: FIELD,
  },
  "2026-01-01": {
    amara: LEADERSHIP,
    daniel: [
      MEI,
      PRIYA,
      ELENA,
      { id: "ravi", name: "Ravi Menon", title: "Staff Engineer" },
    ],
    mei: [TOMAS, AISHA],
    priya: [],
    hannah: SALES,
    samuel: FIELD,
  },
};

function wait(ms: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}

function toNodes(people: Person[]): TreeItems<Role> {
  return Object.fromEntries(
    people.map((person) => [
      person.id,
      {
        name: person.name,
        folder: person.manages,
        data: { title: person.title },
      },
    ]),
  );
}

function LazyLoadingTree({ loadTeam }: { loadTeam?: LoadTeam }) {
  const headingId = React.useId();
  const [asOf, setAsOf] = React.useState<Snapshot>("today");
  const failed = React.useRef(false);
  const load: LoadTeam =
    loadTeam ??
    (async (id, { asOf: date, signal }) => {
      await wait(LOAD_DELAY_MS, signal);
      if (id === FLAKY_MANAGER && !failed.current) {
        failed.current = true;
        throw new Error("Network error");
      }

      return TEAMS[date][id] ?? [];
    });
  // A new snapshot aborts the loads in flight and reloads the teams still open.
  const tree = useTreeView({
    rootId: "root",
    items: ROOT,
    source: asOf,
    loadChildren: (id, { signal }) => load(id, { asOf, signal }).then(toNodes),
    defaultExpandedIds: DEFAULT_EXPANDED,
    selectionMode: "none",
    labels: LABELS,
  });

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 id={headingId} className="text-sm font-medium">
          Reporting lines
        </h3>
        <ToggleGroup
          variant="outline"
          size="sm"
          value={[asOf]}
          onValueChange={(value) => {
            const next = SNAPSHOTS.find((s) => s.value === value[0]);
            if (next) setAsOf(next.value);
          }}
          aria-label="Snapshot"
        >
          {SNAPSHOTS.map((snapshot) => (
            <ToggleGroupItem key={snapshot.value} value={snapshot.value}>
              {snapshot.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      <Tree tree={tree} aria-labelledby={headingId}>
        {(item) => {
          const { name, data } = item.getItemData();
          // The row is named by the person; the title describes it, as it is drawn.
          const titleId = `${headingId}-title-${item.getId()}`;

          return (
            <TreeItem item={item} aria-describedby={titleId}>
              <TreeItemGuides />
              <TreeItemIndicator />
              <TreeItemLabel>
                {name}
                <span id={titleId} className="text-muted-foreground">
                  {" "}
                  · {data?.title}
                </span>
              </TreeItemLabel>
              <TreeItemStatus />
            </TreeItem>
          );
        }}
      </Tree>
    </div>
  );
}

export { LazyLoadingTree };
