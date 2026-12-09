"use client";

import * as React from "react";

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
import { Spinner } from "@/components/ui/spinner";

const RETURNS = [
  { id: "R-208", item: "Ramen bowl", stage: "Requested" },
  { id: "R-205", item: "Stoneware mug", stage: "Coming back" },
  { id: "R-203", item: "Salad bowl", stage: "At the bench" },
];

type Status = "idle" | "refreshing" | "failed";

// The demo's server fails once, then answers; a real app passes its own fetch.
function demoRefresh() {
  let calls = 0;
  return () =>
    new Promise<string>((resolve, reject) => {
      calls += 1;
      const failing = calls === 1;
      setTimeout(() => (failing ? reject() : resolve("10:47")), 800);
    });
}

// Refreshing updates rows already shown: they stay readable while it works and
// after it fails, and the line beside Retry says how old they are.
function RefreshKeepsRowsCard({
  refresh,
}: {
  refresh?: () => Promise<string>;
}) {
  const [fallback] = React.useState(demoRefresh);
  const [status, setStatus] = React.useState<Status>("idle");
  const [updatedAt, setUpdatedAt] = React.useState("10:42");
  const refreshRef = React.useRef<HTMLButtonElement>(null);
  const retryRef = React.useRef<HTMLButtonElement>(null);
  const fromRetry = React.useRef(false);

  // Retry unmounts on success: focus it held moves to Refresh, focus moved elsewhere stays.
  React.useEffect(() => {
    if (status !== "idle" || !fromRetry.current) return;
    fromRetry.current = false;
    if (document.activeElement === document.body) refreshRef.current?.focus();
  }, [status]);

  const run = async () => {
    fromRetry.current = document.activeElement === retryRef.current;
    setStatus("refreshing");
    try {
      setUpdatedAt(await (refresh ?? fallback)());
      setStatus("idle");
    } catch {
      setStatus("failed");
    }
  };

  const busy = status === "refreshing";

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Open returns</CardTitle>
        <CardDescription>3 waiting on the bench</CardDescription>
        <CardAction>
          <Button
            ref={refreshRef}
            variant="outline"
            size="sm"
            disabled={busy}
            onClick={run}
          >
            {busy && <Spinner data-icon="inline-start" />}
            {busy ? "Refreshing" : "Refresh"}
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-2 text-sm">
          {RETURNS.map((r) => (
            <li key={r.id} className="flex justify-between gap-4">
              <span>
                {r.id} · {r.item}
              </span>
              <span className="text-muted-foreground">{r.stage}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="gap-2">
        <p role="status" className="text-sm">
          {status === "failed" ? (
            <span className="text-destructive">
              Couldn&apos;t update. Showing {updatedAt}.
            </span>
          ) : (
            <span className="text-muted-foreground">Updated {updatedAt}</span>
          )}
        </p>
        {status === "failed" && (
          <Button
            ref={retryRef}
            variant="outline"
            size="sm"
            className="ms-auto"
            onClick={run}
          >
            Retry
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

export { RefreshKeepsRowsCard };
