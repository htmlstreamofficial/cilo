"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Spinner } from "@/components/ui/spinner";

type Load = "idle" | "loading" | "failed" | "retrying" | "ready";

const EVENTS = [
  { time: "Mon 08:12", text: "Left the depot" },
  { time: "Mon 13:40", text: "Delivery attempted, nobody in" },
  { time: "Tue 09:05", text: "Delivered to the site office" },
];

// The detail loads the first time the panel opens and its state lives inside the
// panel; the trigger stays the same toggle and folding never cancels the load.
function LoadOnOpenCollapsible() {
  const [open, setOpen] = React.useState(false);
  const [load, setLoad] = React.useState<Load>("idle");
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const retryButton = React.useRef<HTMLButtonElement>(null);
  const list = React.useRef<HTMLOListElement>(null);
  const retried = React.useRef(false);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  // The demo's first request fails so Retry has something to recover.
  function fetchHistory() {
    setLoad((current) => (current === "failed" ? "retrying" : "loading"));
    attempts.current += 1;
    timer.current = setTimeout(() => {
      const ok = attempts.current > 1;
      setLoad(ok ? "ready" : "failed");
      if (!ok || !retried.current) return;
      retried.current = false;

      // Retry goes disabled and then away, so the focus it dropped to the page
      // goes on to the history; focus moved elsewhere meanwhile stays.
      requestAnimationFrame(() => {
        const active = document.activeElement;
        const dropped =
          !active || active === document.body || active === retryButton.current;
        if (dropped) list.current?.focus();
      });
    }, 1200);
  }

  function retry() {
    retried.current = true;
    fetchHistory();
  }

  function toggle(next: boolean) {
    setOpen(next);
    if (next && load === "idle") fetchHistory();
  }

  return (
    <Collapsible open={open} onOpenChange={toggle} className="w-full max-w-sm">
      <div className="rounded-lg border">
        <h3>
          <CollapsibleTrigger
            render={<Button variant="ghost" className="w-full justify-start" />}
          >
            Delivery history
            <span className="text-muted-foreground">· 3 events</span>
            <IconPlaceholder
              lucide="ChevronDownIcon"
              hugeicons="ArrowDown01Icon"
              phosphor="CaretDownIcon"
              tabler="IconChevronDown"
              remixicon="RiArrowDownSLine"
              className="ms-auto transition-transform group-data-panel-open/button:rotate-180"
            />
          </CollapsibleTrigger>
        </h3>
        <CollapsibleContent>
          <div className="px-2.5 pb-2.5 text-sm">
            {load === "ready" ? (
              <ol
                ref={list}
                tabIndex={-1}
                aria-label="Delivery history"
                className="flex flex-col gap-1 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {EVENTS.map((event) => (
                  <li key={event.time} className="flex gap-3">
                    <span className="w-20 shrink-0 text-muted-foreground tabular-nums">
                      {event.time}
                    </span>
                    {event.text}
                  </li>
                ))}
              </ol>
            ) : load === "failed" || load === "retrying" ? (
              <div className="flex flex-col items-start gap-2">
                <p className="text-muted-foreground">
                  Couldn&apos;t load the delivery history.
                </p>
                <Button
                  ref={retryButton}
                  variant="outline"
                  size="sm"
                  disabled={load === "retrying"}
                  onClick={retry}
                >
                  {load === "retrying" && <Spinner data-icon="inline-start" />}
                  Retry
                </Button>
              </div>
            ) : (
              <p className="flex items-center gap-2 text-muted-foreground">
                <Spinner />
                Loading the delivery history…
              </p>
            )}
          </div>
        </CollapsibleContent>
        <p role="status" className="sr-only">
          {load === "failed"
            ? "Couldn't load the delivery history."
            : load === "ready"
              ? "Delivery history loaded."
              : ""}
        </p>
      </div>
    </Collapsible>
  );
}

export { LoadOnOpenCollapsible };
