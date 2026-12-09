"use client";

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

type Decision = "approve" | "send-back";

// A proposal waiting on a person: the header's action slot holds its state
// word, and the footer holds the only two ways forward.
function ApprovalCard({
  onDecide,
}: {
  onDecide?: (decision: Decision) => void;
}) {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardDescription>Proposed</CardDescription>
        <CardTitle>Refund order #1042</CardTitle>
        <CardAction>
          <span className="text-sm font-medium text-warning">Needs you</span>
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
      </CardContent>
      <CardFooter className="gap-2">
        <Button className="flex-1" onClick={() => onDecide?.("approve")}>
          Approve
        </Button>
        <Button variant="outline" onClick={() => onDecide?.("send-back")}>
          Send back
        </Button>
      </CardFooter>
    </Card>
  );
}

export { ApprovalCard };
