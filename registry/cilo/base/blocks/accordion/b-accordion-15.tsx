"use client";

import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const REPORTS = [
  { value: "usage", title: "Usage this month" },
  { value: "errors", title: "Error rate" },
  { value: "latency", title: "Latency by region" },
];

const RESULTS: Record<string, string> = {
  usage:
    "1.2M requests, 38% of the plan's quota, trending 6% below last month.",
  errors:
    "0.12% of requests failed; 80% of them were client-side 4xx responses.",
  latency: "p95 of 140 ms in EU, 210 ms in US-East, 380 ms in AP-South.",
};

// The demo's error report fails its first load, so the panel's failure path shows.
const FAILS_ONCE = "errors";

type Loaded = Record<string, string | undefined>;

// Detail loads the first time its section opens and is kept afterwards; a
// failed load stays in its open panel with a Retry that repeats only that load.
function LazyContentAccordion() {
  const [loaded, setLoaded] = React.useState<Loaded>({});
  const [pending, setPending] = React.useState<string[]>([]);
  const [failed, setFailed] = React.useState<string[]>([]);
  const attempts = React.useRef<Record<string, number>>({});
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  // A load still in flight when the accordion unmounts must not set state.
  React.useEffect(() => {
    return () => timers.current.forEach((id) => clearTimeout(id));
  }, []);

  function load(value: string) {
    if (loaded[value] || pending.includes(value)) return;
    const attempt = (attempts.current[value] ?? 0) + 1;
    attempts.current[value] = attempt;
    setPending((current) => [...current, value]);
    const id = setTimeout(() => {
      timers.current = timers.current.filter((item) => item !== id);
      setPending((current) => current.filter((item) => item !== value));
      if (value === FAILS_ONCE && attempt === 1) {
        setFailed((current) => [...current, value]);
        return;
      }

      setFailed((current) => current.filter((item) => item !== value));
      setLoaded((current) => ({ ...current, [value]: RESULTS[value] }));
    }, 900);
    timers.current.push(id);
  }

  return (
    <Accordion
      onValueChange={(open) => open.forEach((value) => load(String(value)))}
    >
      {REPORTS.map((report) => {
        const busy = pending.includes(report.value);
        const hasFailed = failed.includes(report.value);

        return (
          <AccordionItem key={report.value} value={report.value}>
            <AccordionTrigger>{report.title}</AccordionTrigger>
            <AccordionContent>
              <div
                aria-live="polite"
                className="flex flex-col items-start gap-2 text-muted-foreground"
              >
                {loaded[report.value] ??
                  (hasFailed && !busy ? (
                    <span>
                      Couldn&apos;t load the {report.title.toLowerCase()}{" "}
                      report.
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Spinner />
                      Loading report…
                    </span>
                  ))}
                {hasFailed && (
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => load(report.value)}
                  >
                    Retry
                  </Button>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}

export { LazyContentAccordion };
