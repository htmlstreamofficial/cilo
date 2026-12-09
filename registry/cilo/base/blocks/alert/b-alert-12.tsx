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

const WARN_AT = 120;
const EXTEND_MINUTES = 30;

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// The countdown ticks visibly, but the urgent region speaks only on arrival and
// at the last minute; extending states the new end time where focus was.
function SessionExpiryAlert() {
  const [left, setLeft] = React.useState<number | null>(WARN_AT);
  const [extendedTo, setExtendedTo] = React.useState("");
  const [arrived, setArrived] = React.useState(false);
  const stayRef = React.useRef<HTMLButtonElement>(null);
  const doneRef = React.useRef<HTMLDivElement>(null);
  const hadFocus = React.useRef(false);

  React.useEffect(() => {
    if (left === null || left === 0) return;
    const timer = setTimeout(() => setLeft(left - 1), 1000);

    return () => clearTimeout(timer);
  }, [left]);

  // Drawn empty and filled a task after mount, so the arrival is announced; the
  // text changes again only at 1:00 and 0.
  React.useEffect(() => {
    const timer = setTimeout(() => setArrived(true), 0);

    return () => clearTimeout(timer);
  }, []);

  let urgent = "";
  if (arrived && left !== null) {
    if (left === 0) urgent = "Your session has ended.";
    else if (left <= 60) urgent = "Your session ends in 1 minute.";
    else urgent = "Your session ends in 2 minutes.";
  }

  React.useEffect(() => {
    if (extendedTo && hadFocus.current) doneRef.current?.focus();
  }, [extendedTo]);

  function stay() {
    const until = new Date(Date.now() + EXTEND_MINUTES * 60_000);
    hadFocus.current = document.activeElement === stayRef.current;
    setLeft(null);
    setExtendedTo(
      until.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    );
  }

  return (
    <div className="w-full max-w-md">
      {left === 0 ? (
        <Alert role="presentation" variant="destructive">
          <IconPlaceholder
            lucide="AlertCircleIcon"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            tabler="IconAlertCircle"
            remixicon="RiErrorWarningLine"
          />
          <AlertTitle>Your session has ended</AlertTitle>
          <AlertDescription>
            Sign in again to continue. Unsaved changes in this form were not
            kept.
          </AlertDescription>
        </Alert>
      ) : left !== null ? (
        <Alert
          role="presentation"
          className="border-warning/30 bg-warning/10 text-warning *:[svg]:text-warning"
        >
          <IconPlaceholder
            lucide="ClockIcon"
            hugeicons="Clock01Icon"
            phosphor="ClockIcon"
            tabler="IconClock"
            remixicon="RiTimeLine"
          />
          <AlertTitle>
            Your session ends in{" "}
            <span className="tabular-nums">{clock(left)}</span>
          </AlertTitle>
          <AlertDescription className="text-warning/80">
            Unsaved changes in this form will be lost when you&apos;re signed
            out.
          </AlertDescription>
          <AlertAction>
            <Button ref={stayRef} size="xs" onClick={stay}>
              Stay signed in
            </Button>
          </AlertAction>
        </Alert>
      ) : null}
      <div role="status">
        {left === null && (
          <Alert
            ref={doneRef}
            role="presentation"
            tabIndex={-1}
            className="border-success/30 bg-success/10 text-success *:[svg]:text-success"
          >
            <IconPlaceholder
              lucide="CheckCircle2Icon"
              hugeicons="CheckmarkCircle02Icon"
              phosphor="CheckCircleIcon"
              tabler="IconCircleCheck"
              remixicon="RiCheckboxCircleLine"
            />
            <AlertTitle>Session extended to {extendedTo}</AlertTitle>
          </Alert>
        )}
      </div>
      <span role="alert" className="sr-only">
        {urgent}
      </span>
    </div>
  );
}

export { SessionExpiryAlert };
