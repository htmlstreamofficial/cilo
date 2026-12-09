"use client";

import * as React from "react";
import { cva } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const LINES = [
  { label: "Refund to Maya Chen", value: "$42.00" },
  { label: "Return shipping label", value: "$6.50" },
];
const TOTAL = "$48.50";

// A real app records the server's time; the demo shows a fixed one.
const DECIDED_AT = "6:14 PM";

type Decision = { kind: "approve" | "send-back"; at: string };

const STATE = {
  waiting: "Needs you",
  approve: "Approved",
  "send-back": "Sent back",
};
const stateWord = cva("text-sm font-medium", {
  variants: {
    state: {
      waiting: "text-warning",
      approve: "text-success",
      "send-back": "text-muted-foreground",
    },
  },
});

// The decision settles in place: the state word changes and the buttons give
// way to a receipt line, which takes focus because the pressed button is gone.
function SettlingApprovalCard() {
  const [decision, setDecision] = React.useState<Decision | null>(null);
  const receiptRef = React.useRef<HTMLParagraphElement>(null);
  const state = decision?.kind ?? "waiting";

  // The receipt mounts in the same commit that removes the buttons.
  React.useEffect(() => {
    if (decision) receiptRef.current?.focus();
  }, [decision]);

  // A real app keeps the buttons pending until the server confirms.
  const decide = (kind: Decision["kind"]) =>
    setDecision({ kind, at: DECIDED_AT });

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardDescription>Proposed</CardDescription>
        <CardTitle>Refund order #1042</CardTitle>
        <CardAction>
          <span className={stateWord({ state })}>{STATE[state]}</span>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-2 text-sm">
          {LINES.map((line) => (
            <div key={line.label} className="flex justify-between gap-4">
              <dt className="text-muted-foreground">{line.label}</dt>
              <dd className="tabular-nums">{line.value}</dd>
            </div>
          ))}
          <div className="mt-1 flex justify-between gap-4 border-t pt-3 font-medium">
            <dt>Total</dt>
            <dd className="tabular-nums">{TOTAL}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-muted-foreground">
          Held for you: refunds over $20 need a person.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        {decision ? (
          <p
            ref={receiptRef}
            tabIndex={-1}
            className="text-sm text-muted-foreground"
          >
            {decision.kind === "approve"
              ? `Approved by you at ${decision.at}.`
              : `Sent back by you at ${decision.at}. Nothing was sent or changed.`}
          </p>
        ) : (
          <>
            <Button className="flex-1" onClick={() => decide("approve")}>
              Approve
            </Button>
            <Button variant="outline" onClick={() => decide("send-back")}>
              Send back
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}

export { SettlingApprovalCard };
