"use client";

import * as React from "react";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

type Batch = {
  events: string[];
  newer: string | null;
  older: string | null;
};

// The demo source answers a cursor with one batch and the cursors around it,
// never a total; the last batch is full, yet it carries no older cursor.
const FEED: Record<string, Batch> = {
  a: {
    events: [
      "Deploy finished · api",
      "Invoice #2041 paid",
      "Ana joined Billing",
      "Backup completed",
    ],
    newer: null,
    older: "b",
  },
  b: {
    events: [
      "Domain renewed",
      "Invoice #2040 paid",
      "Webhook endpoint added",
      "Deploy finished · web",
    ],
    newer: "a",
    older: "c",
  },
  c: {
    events: [
      "Team plan started",
      "Leo joined Support",
      "API key rotated",
      "Workspace created",
    ],
    newer: "b",
    older: null,
  },
};

// No page numbers and no "of N": a cursor can only step to the batch beside
// it, and Older shows only while the source hands back an older cursor.
function CursorPagination() {
  const [cursor, setCursor] = React.useState("a");
  const newer = React.useRef<HTMLAnchorElement>(null);
  const older = React.useRef<HTMLAnchorElement>(null);
  const moved = React.useRef(false);
  const batch = FEED[cursor]!;

  // A control that disappears at an end hands focus to the one that remains.
  React.useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    if (document.activeElement !== document.body) return;
    (newer.current ?? older.current)?.focus();
  }, [cursor]);

  const go = (target: string | null) => {
    if (!target) return;
    moved.current = true;
    setCursor(target);
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ul aria-label="Activity" className="flex flex-col text-sm">
        {batch.events.map((event) => (
          <li key={event} className="border-b py-2">
            {event}
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-4">
        <p aria-live="polite" className="text-sm text-muted-foreground">
          {batch.older
            ? `${batch.events.length} ${batch.events.length === 1 ? "event" : "events"}`
            : `${batch.events.length} ${batch.events.length === 1 ? "event" : "events"} · end of activity`}
        </p>
        <Pagination className="mx-0 w-auto" aria-label="Activity pages">
          <PaginationContent>
            {batch.newer && (
              <PaginationItem>
                <PaginationPrevious
                  ref={newer}
                  text="Newer"
                  aria-label="Newer events"
                  onClick={() => go(batch.newer)}
                />
              </PaginationItem>
            )}
            {batch.older && (
              <PaginationItem>
                <PaginationNext
                  ref={older}
                  text="Older"
                  aria-label="Older events"
                  onClick={() => go(batch.older)}
                />
              </PaginationItem>
            )}
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

export { CursorPagination };
