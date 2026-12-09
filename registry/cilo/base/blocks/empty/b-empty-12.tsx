"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

const REQUESTS = [
  "Leave request · Mara Ortiz",
  "Expense claim · Jonah Reid",
  "Purchase order · Site 4 scaffolding",
];

// Archiving everything ends in a quiet, finished state that asks for nothing;
// Undo brings back exactly what was archived, and focus follows each swap.
function ClearedUndoEmpty() {
  const id = React.useId();
  const [requests, setRequests] = React.useState(REQUESTS);
  const [archived, setArchived] = React.useState<string[]>([]);
  const moved = React.useRef(false);

  const focusOnArrival = (node: HTMLElement | null) => {
    if (!node || !moved.current) return;
    moved.current = false;
    node.focus();
  };

  if (requests.length) {
    return (
      <section
        aria-labelledby={`${id}-title`}
        className="flex w-full max-w-sm flex-col gap-2"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 id={`${id}-title`} className="text-sm font-medium">
            Approvals
          </h3>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              moved.current = true;
              setArchived(requests);
              setRequests([]);
            }}
          >
            Archive all
          </Button>
        </div>
        <ul
          ref={focusOnArrival}
          tabIndex={-1}
          aria-label={`Requests, ${requests.length}`}
          className="flex flex-col divide-y rounded-lg border text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {requests.map((request) => (
            <li key={request} className="px-3 py-2">
              {request}
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <IconPlaceholder
            lucide="CircleCheckIcon"
            tabler="IconCircleCheck"
            hugeicons="CheckmarkCircle02Icon"
            phosphor="CheckCircleIcon"
            remixicon="RiCheckboxCircleLine"
          />
        </EmptyMedia>
        <EmptyTitle>Inbox cleared</EmptyTitle>
        <EmptyDescription role="status">
          {archived.length} {archived.length === 1 ? "request" : "requests"}{" "}
          archived. New ones will show up here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button
          ref={focusOnArrival}
          variant="outline"
          onClick={() => {
            moved.current = true;
            setRequests(archived);
            setArchived([]);
          }}
        >
          Undo
        </Button>
      </EmptyContent>
    </Empty>
  );
}

export { ClearedUndoEmpty };
