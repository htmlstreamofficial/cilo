"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const VIEWS = [
  { value: "activity", label: "Activity" },
  { value: "invoices", label: "Invoices" },
  { value: "members", label: "Members" },
] as const;

type View = (typeof VIEWS)[number]["value"];

const ROWS: Record<View, string[]> = {
  activity: [
    "Ana renamed the workspace",
    "Theo invited 2 people",
    "Billing plan changed to Team",
  ],
  invoices: ["INV-0412 · $480 · Paid", "INV-0398 · $480 · Paid"],
  members: ["Ana Ruiz · Owner", "Theo Park · Admin", "Mia Chen · Member"],
};

type Loader = (view: View, attempt: number) => Promise<string[]>;

type Load =
  | { status: "loading"; retry: boolean }
  | { status: "ready"; rows: string[] }
  | { status: "error"; message: string };

// Stand-in for the product's fetcher: Invoices fails its first load so Retry can be tried.
const loadView: Loader = (view, attempt) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (view === "invoices" && attempt === 1) {
        reject(new Error("the request timed out"));
      } else {
        resolve(ROWS[view]);
      }
    }, 600);
  });

// Each panel loads the first time its tab is opened and is kept after that; manual
// activation means moving focus along the list never starts a request.
function LoadingPanelTabs({ load = loadView }: { load?: Loader }) {
  const [view, setView] = React.useState<View>("activity");
  // Activity is open first, so it starts out loading and its request goes out with the block.
  const [loads, setLoads] = React.useState<Partial<Record<View, Load>>>({
    activity: { status: "loading", retry: false },
  });
  const attempts = React.useRef<Partial<Record<View, number>>>({});

  // Only the latest attempt for a view may settle it, so a late reply never wins.
  const request = React.useCallback(
    (target: View) => {
      const attempt = (attempts.current[target] ?? 0) + 1;
      attempts.current[target] = attempt;
      const settle = (next: Load) => {
        if (attempts.current[target] !== attempt) return;
        setLoads((current) => ({ ...current, [target]: next }));
      };
      load(target, attempt).then(
        (rows) => settle({ status: "ready", rows }),
        (error: Error) => settle({ status: "error", message: error.message }),
      );
    },
    [load],
  );

  React.useEffect(() => {
    request("activity");
  }, [request]);

  const start = (target: View, retry: boolean) => {
    setLoads((current) => ({
      ...current,
      [target]: { status: "loading", retry },
    }));
    request(target);
  };

  const open = (next: View) => {
    setView(next);
    if (!loads[next]) start(next, false);
  };

  // One region outside the panels says the open tab's wait, so it is there before the words.
  const active = loads[view];
  const waiting =
    active?.status !== "loading"
      ? ""
      : active.retry
        ? "Retrying…"
        : `Loading ${VIEWS.find((v) => v.value === view)?.label.toLowerCase()}…`;

  return (
    <Tabs
      value={view}
      onValueChange={(next) => open(next as View)}
      className="w-full max-w-md"
    >
      <p role="status" className="sr-only">
        {waiting}
      </p>
      <TabsList>
        {VIEWS.map((v) => (
          <TabsTrigger key={v.value} value={v.value}>
            {v.label}
          </TabsTrigger>
        ))}
      </TabsList>
      {VIEWS.map((v) => {
        const state = loads[v.value];
        const failed = state?.status === "error";
        const retrying = state?.status === "loading" && state.retry;
        return (
          <TabsContent key={v.value} value={v.value}>
            {state?.status === "ready" && (
              <ul className="flex flex-col divide-y text-sm">
                {state.rows.map((row) => (
                  <li key={row} className="py-2">
                    {row}
                  </li>
                ))}
              </ul>
            )}
            {state?.status === "loading" && !retrying && (
              <p aria-hidden="true" className="text-sm text-muted-foreground">
                Loading {v.label.toLowerCase()}…
              </p>
            )}
            {(failed || retrying) && (
              // Retry stays in place, disabled while it runs.
              <div className="flex flex-col items-start gap-2">
                {state?.status === "error" ? (
                  <p role="alert" className="text-sm text-destructive">
                    {v.label} couldn&apos;t load: {state.message}.
                  </p>
                ) : (
                  <p
                    aria-hidden="true"
                    className="text-sm text-muted-foreground"
                  >
                    Retrying…
                  </p>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={retrying}
                  onClick={() => start(v.value, true)}
                >
                  Retry
                </Button>
              </div>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}

export { LoadingPanelTabs };
