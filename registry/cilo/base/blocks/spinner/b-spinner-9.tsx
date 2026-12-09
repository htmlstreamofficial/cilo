"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

// The glyph waits this long, so a cached answer never flashes a spinner,
// and once shown stays at least MIN_SHOWN, so it never flickers.
const SHOW_AFTER = 400;
const MIN_SHOWN = 500;

const INITIAL_BALANCE = "$4,210.00";

// Stand-in for the balance request; the page passes its own.
function fetchBalance() {
  return new Promise<string>((resolve) =>
    setTimeout(() => resolve("$4,236.50"), 1500),
  );
}

type Status = "idle" | "busy" | "done" | "failed";

function DelayedSpinner({
  load = fetchBalance,
}: {
  load?: () => Promise<string>;
}) {
  const [balance, setBalance] = React.useState(INITIAL_BALANCE);
  const [status, setStatus] = React.useState<Status>("idle");
  const [glyph, setGlyph] = React.useState(false);
  const attemptRef = React.useRef(0);
  const shownAtRef = React.useRef(0);
  const timersRef = React.useRef<ReturnType<typeof setTimeout>[]>([]);

  React.useEffect(() => {
    const timers = timersRef.current;

    return () => {
      attemptRef.current += 1;
      timers.forEach(clearTimeout);
    };
  }, []);

  function later(fn: () => void, ms: number) {
    timersRef.current.push(setTimeout(fn, ms));
  }

  async function refresh() {
    if (status === "busy") {
      return;
    }
    const attempt = ++attemptRef.current;
    shownAtRef.current = 0;
    setStatus("busy");
    later(() => {
      if (attemptRef.current === attempt) {
        shownAtRef.current = Date.now();
        setGlyph(true);
      }
    }, SHOW_AFTER);

    try {
      const next = await load();
      if (attemptRef.current !== attempt) {
        return;
      }
      const finish = () => {
        if (attemptRef.current !== attempt) {
          return;
        }
        attemptRef.current += 1;
        setBalance(next);
        setGlyph(false);
        setStatus("done");
      };
      const shownFor = shownAtRef.current ? Date.now() - shownAtRef.current : 0;
      if (shownAtRef.current && shownFor < MIN_SHOWN) {
        later(finish, MIN_SHOWN - shownFor);
      } else {
        finish();
      }
    } catch {
      // An error is never held back by the glyph's minimum.
      if (attemptRef.current === attempt) {
        attemptRef.current += 1;
        setGlyph(false);
        setStatus("failed");
      }
    }
  }

  const busy = status === "busy";
  let line: React.ReactNode = null;
  if (glyph) {
    line = (
      <>
        <Spinner aria-hidden />
        Refreshing balance…
      </>
    );
  } else if (status === "done") {
    line = <span className="text-muted-foreground">Balance updated</span>;
  } else if (status === "failed") {
    line = (
      <span className="text-destructive">
        Couldn&apos;t refresh the balance. Try again.
      </span>
    );
  }

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium">Balance</h3>
        <Button variant="outline" size="sm" onClick={refresh} disabled={busy}>
          Refresh balance
        </Button>
      </div>
      <p
        aria-busy={busy}
        className={cn(
          "text-2xl font-semibold tabular-nums",
          busy && "text-muted-foreground",
        )}
      >
        {balance}
      </p>
      <p role="status" className="flex min-h-5 items-center gap-2 text-sm">
        {line}
      </p>
    </div>
  );
}

export { DelayedSpinner };
