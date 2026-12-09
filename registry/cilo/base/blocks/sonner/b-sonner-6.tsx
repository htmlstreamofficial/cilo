"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const REPORTS = [
  { id: "q2-revenue", name: "Q2 revenue report" },
  { id: "q3-revenue", name: "Q3 revenue report" },
  { id: "hiring-2027", name: "Hiring plan 2027" },
];

type Report = (typeof REPORTS)[number];

// Each toast's Undo closes over its own report, so a later archive never redirects it.
function SonnerUndoRestore() {
  const [archived, setArchived] = React.useState<string[]>([]);
  const listRef = React.useRef<HTMLDivElement>(null);
  const focusNext = React.useRef<string | null>(null);
  const visible = REPORTS.filter((report) => !archived.includes(report.id));

  React.useEffect(() => {
    const target = focusNext.current;
    if (target === null) return;
    focusNext.current = null;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-focus-target="${target}"]`)
      ?.focus();
  }, [archived]);

  function restore(report: Report) {
    focusNext.current = report.id;
    setArchived((ids) => ids.filter((id) => id !== report.id));
  }

  function archive(report: Report, index: number) {
    const rest = visible.filter((item) => item.id !== report.id);
    focusNext.current = rest[Math.min(index, rest.length - 1)]?.id ?? "empty";
    setArchived((ids) => [...ids, report.id]);
    toast(`Archived: ${report.name}`, {
      id: `archive-${report.id}`,
      description: "Moved out of Reports.",
      action: { label: "Undo", onClick: () => restore(report) },
    });
  }

  return (
    <div ref={listRef} className="flex w-full max-w-sm flex-col gap-2">
      {visible.length > 0 ? (
        <ul
          aria-label="Reports"
          className="flex flex-col divide-y rounded-lg border"
        >
          {visible.map((report, index) => (
            <li
              key={report.id}
              className="flex items-center justify-between gap-2 px-3 py-2 text-sm"
            >
              <span>{report.name}</span>
              <Button
                variant="outline"
                size="sm"
                data-focus-target={report.id}
                aria-label={`Archive ${report.name}`}
                onClick={() => archive(report, index)}
              >
                Archive
              </Button>
            </li>
          ))}
        </ul>
      ) : (
        <p
          tabIndex={-1}
          data-focus-target="empty"
          className="text-sm text-muted-foreground"
        >
          All reports are archived.
        </p>
      )}
    </div>
  );
}

export { SonnerUndoRestore };
