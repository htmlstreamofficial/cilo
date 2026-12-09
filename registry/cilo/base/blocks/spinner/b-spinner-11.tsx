"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

const QUEUED = 3;

// Stand-in for sending the queued changes; the page passes its own.
function sendChanges(_count: number, signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    const id = setTimeout(resolve, 1500);
    signal.addEventListener("abort", () => {
      clearTimeout(id);
      reject(new DOMException("Aborted", "AbortError"));
    });
  });
}

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);

  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

// The server has no connection to read, so it renders online, as the page first does.
function useOnline() {
  return React.useSyncExternalStore(
    subscribe,
    () => navigator.onLine !== false,
    () => true,
  );
}

// Waiting and working stay apart: offline aborts the attempt and the line goes
// static, so queued changes never look active; online resumes them in a new one.
function OfflineSync({
  sync = sendChanges,
}: {
  sync?: (count: number, signal: AbortSignal) => Promise<void>;
}) {
  const online = useOnline();
  const [pending, setPending] = React.useState(QUEUED);
  const [failed, setFailed] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);
  const [run, setRun] = React.useState({ online, sync });
  const statusRef = React.useRef<HTMLSpanElement>(null);
  const retryRef = React.useRef<HTMLButtonElement>(null);

  // A failure belongs to its attempt: a new connection or sender starts the next one clean.
  if (run.online !== online || run.sync !== sync) {
    setRun({ online, sync });
    setFailed(false);
  }

  React.useEffect(() => {
    if (!online || pending === 0) {
      return;
    }
    const controller = new AbortController();
    sync(pending, controller.signal).then(
      () => {
        if (controller.signal.aborted) {
          return;
        }
        // Retry leaves with the work; its focus moves to the synced line.
        if (document.activeElement === retryRef.current) {
          requestAnimationFrame(() => statusRef.current?.focus());
        }
        setPending(0);
      },
      () => {
        if (!controller.signal.aborted) {
          setFailed(true);
        }
      },
    );

    return () => controller.abort();
  }, [online, pending, sync, attempt]);

  let line: React.ReactNode;
  if (pending === 0) {
    line = <span className="text-muted-foreground">All changes synced</span>;
  } else if (online && failed) {
    line = (
      <span className="text-destructive">
        Couldn&apos;t sync {pending} {pending === 1 ? "change" : "changes"}.
        They&apos;re still saved here.
      </span>
    );
  } else if (online) {
    line = (
      <>
        <Spinner aria-hidden />
        Syncing {pending} {pending === 1 ? "change" : "changes"}…
      </>
    );
  } else {
    line = (
      <>
        <IconPlaceholder
          lucide="CloudOffIcon"
          tabler="IconCloudOff"
          hugeicons="CloudOffIcon"
          phosphor="CloudSlashIcon"
          remixicon="RiCloudOffLine"
          aria-hidden
          className="size-4 shrink-0 text-muted-foreground"
        />
        Offline · {pending} {pending === 1 ? "change" : "changes"} waiting to
        sync
      </>
    );
  }

  return (
    <div className="flex items-center gap-2 text-sm">
      <span
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex min-w-0 flex-1 items-center gap-2"
      >
        {line}
      </span>
      {online && pending > 0 && (failed || attempt > 0) ? (
        <Button
          ref={retryRef}
          variant="outline"
          size="sm"
          onClick={() => {
            setFailed(false);
            setAttempt((n) => n + 1);
          }}
          disabled={!failed}
        >
          Retry
        </Button>
      ) : null}
    </div>
  );
}

export { OfflineSync };
