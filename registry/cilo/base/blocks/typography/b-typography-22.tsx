"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";

type Change = { id: number; from: string; to: string; reason: string };
type Decision = "open" | "accepted" | "rejected";

const CHANGES: Change[] = [
  {
    id: 1,
    from: "600 mm",
    to: "750 mm",
    reason: "Structural calc rev C spaces the brackets at 750 mm.",
  },
  {
    id: 2,
    from: "should",
    to: "must",
    reason: "Torque is a requirement, not a recommendation.",
  },
  {
    id: 3,
    from: "Friday",
    to: "Thursday 12:00",
    reason: "Panels lift on Friday morning; results are needed first.",
  },
  {
    id: 4,
    from: "approximately",
    to: "",
    reason: "A pull-test share is a fixed number, not an estimate.",
  },
];

function byId(id: number) {
  return CHANGES.find((change) => change.id === id)!;
}

// What a change's Accept and Reject are named after, visible text first.
function summary(change: Change) {
  return change.to
    ? `${change.from} to ${change.to}`
    : `remove “${change.from}”`;
}

// The clause is fixed text around the changes; an open change reads as deleted
// and inserted words, a resolved one as the plain text it settled on.
function SuggestedEdits() {
  const [decisions, setDecisions] = React.useState<Record<number, Decision>>(
    {},
  );
  const [status, setStatus] = React.useState("");
  const headingId = React.useId();
  const heading = React.useRef<HTMLHeadingElement>(null);
  const accepts = React.useRef(new Map<number, HTMLButtonElement>());

  const open = CHANGES.filter((change) => !decisions[change.id]);
  const resolved = CHANGES.length - open.length;

  // Focus moves to the next open change's Accept (else the previous one, else
  // the heading) while that button still exists, so it never falls to the page.
  function resolve(change: Change, decision: Decision) {
    const index = open.findIndex((c) => c.id === change.id);
    const next = open[index + 1] ?? open[index - 1];
    const done =
      decision === "accepted"
        ? change.to
          ? `Accepted: ${change.to}.`
          : `Accepted: removed “${change.from}”.`
        : `Rejected: kept ${change.from}.`;
    setDecisions((current) => ({ ...current, [change.id]: decision }));
    setStatus(
      next ? `${done} ${resolved + 1} of ${CHANGES.length} resolved.` : done,
    );
    (next ? accepts.current.get(next.id) : heading.current)?.focus();
  }

  function word(id: number) {
    const change = byId(id);
    const decision = decisions[id];
    if (decision === "accepted") return change.to;
    if (decision === "rejected") return change.from;

    return (
      <>
        <del className="text-muted-foreground">
          <span className="sr-only">suggested removal </span>
          {change.from}
        </del>
        {change.to ? (
          <>
            {" "}
            <ins className="underline-offset-4">
              <span className="sr-only">suggested addition </span>
              {change.to}
            </ins>
          </>
        ) : null}
      </>
    );
  }

  return (
    <section
      aria-labelledby={headingId}
      className="flex w-full max-w-md flex-col gap-3"
    >
      <div className="flex flex-col gap-1">
        <h3
          id={headingId}
          ref={heading}
          tabIndex={-1}
          className="text-sm font-medium outline-none"
        >
          Curtain wall anchors
        </h3>
        <p className="text-xs text-muted-foreground">
          {resolved} of {CHANGES.length}{" "}
          {CHANGES.length === 1 ? "change" : "changes"} resolved
        </p>
      </div>
      <p className="text-sm leading-relaxed">
        Brackets are fixed at {word(1)} centres and {word(2)} be torqued to
        40&nbsp;N·m. The installer submits pull-test results by {word(3)},
        covering {word(4)} one anchor in ten.
      </p>
      {open.length > 0 ? (
        <ol className="flex flex-col divide-y rounded-lg border text-sm">
          {open.map((change) => (
            <li key={change.id} className="flex flex-col gap-2 px-3 py-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-medium">
                  {change.id}.{" "}
                  {change.to
                    ? `${change.from} → ${change.to}`
                    : `Remove “${change.from}”`}
                </span>
                <span className="text-muted-foreground">{change.reason}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  ref={(node) => {
                    if (node) accepts.current.set(change.id, node);
                    else accepts.current.delete(change.id);
                  }}
                  size="sm"
                  variant="outline"
                  aria-label={`Accept change ${change.id}: ${summary(change)}`}
                  onClick={() => resolve(change, "accepted")}
                >
                  Accept
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  aria-label={`Reject change ${change.id}: ${summary(change)}`}
                  onClick={() => resolve(change, "rejected")}
                >
                  Reject
                </Button>
              </div>
            </li>
          ))}
        </ol>
      ) : null}
      <p role="status" className="sr-only">
        {status}
      </p>
    </section>
  );
}

export { SuggestedEdits };
