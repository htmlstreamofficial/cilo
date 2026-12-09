"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type Outcome = "failed" | "retrying" | "saved";

// The demo's save keeps failing until its third try.
const SUCCEEDS_ON = 3;

// A failed save names what failed and retries that same save; each outcome is
// stated, and success replaces the alert instead of leaving an empty space.
function RetryAlert() {
  const [outcome, setOutcome] = React.useState<Outcome>("failed");
  const [tries, setTries] = React.useState(1);
  const [said, setSaid] = React.useState("");
  const retryRef = React.useRef<HTMLButtonElement>(null);
  const openRef = React.useRef<HTMLAnchorElement>(null);
  const hadFocus = React.useRef(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );

  React.useEffect(() => () => clearTimeout(timer.current), []);

  // Focus follows the outcome only when it was on Retry, which is now gone.
  React.useEffect(() => {
    if (outcome !== "saved" || !hadFocus.current) return;
    openRef.current?.focus();
  }, [outcome]);

  function retry() {
    const attempt = tries + 1;
    setOutcome("retrying");
    timer.current = setTimeout(() => {
      setTries(attempt);
      if (attempt < SUCCEEDS_ON) {
        setOutcome("failed");
        setSaid(`Still couldn't save "Q3 plan".`);
        return;
      }

      hadFocus.current = document.activeElement === retryRef.current;
      setOutcome("saved");
      setSaid(`Saved "Q3 plan".`);
    }, 900);
  }

  return (
    <div className="w-full max-w-md">
      {outcome === "saved" ? (
        <Alert
          role="presentation"
          className="border-success/30 bg-success/10 text-success *:[svg]:text-success"
        >
          <IconPlaceholder
            lucide="CheckCircle2Icon"
            hugeicons="CheckmarkCircle02Icon"
            phosphor="CheckCircleIcon"
            tabler="IconCircleCheck"
            remixicon="RiCheckboxCircleLine"
          />
          <AlertTitle>Saved &quot;Q3 plan&quot;</AlertTitle>
          <AlertDescription className="text-success/80">
            All edits are stored.{" "}
            <a ref={openRef} href="#q3-plan">
              Open Q3 plan
            </a>
          </AlertDescription>
        </Alert>
      ) : (
        <Alert role="presentation" variant="destructive">
          <IconPlaceholder
            lucide="AlertCircleIcon"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            tabler="IconAlertCircle"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>
            {tries > 1 ? "Still couldn't" : "Couldn't"} save &quot;Q3 plan&quot;
          </AlertTitle>
          <AlertDescription>
            {tries > 1 ? "The second try failed too. " : ""}Your edits are still
            here; the server didn&apos;t respond.
          </AlertDescription>
          <AlertAction>
            <Button
              ref={retryRef}
              size="xs"
              variant="outline"
              disabled={outcome === "retrying"}
              onClick={retry}
            >
              {outcome === "retrying" ? "Retrying…" : "Retry"}
            </Button>
          </AlertAction>
        </Alert>
      )}
      <span role="status" className="sr-only">
        {said}
      </span>
    </div>
  );
}

export { RetryAlert };
