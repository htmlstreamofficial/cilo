"use client";

import * as React from "react";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";

// A stand-in for the browser's permission prompt: it refuses the first ask, so the
// refusal shows, and allows the next one.
function requestPermission(attempt: number) {
  const answer = attempt === 1 ? "denied" : "granted";

  return new Promise<"granted" | "denied">((resolve) =>
    setTimeout(() => resolve(answer), 800),
  );
}

type Ask = "idle" | "waiting" | "denied";

// The switch stays off until permission is granted: it never shows on for a
// prerequisite that was refused, and turning it off needs no permission.
function PermissionGatedSetting() {
  const id = React.useId();
  const [alerts, setAlerts] = React.useState(false);
  const [state, setState] = React.useState<Ask>("idle");
  const asks = React.useRef(0);

  const change = async (checked: boolean) => {
    if (!checked) {
      setAlerts(false);
      return;
    }
    if (state === "waiting") return;
    setState("waiting");
    asks.current += 1;
    let next: Ask = "idle";
    try {
      const answer = await requestPermission(asks.current);
      setAlerts(answer === "granted");
      next = answer === "granted" ? "idle" : "denied";
    } finally {
      setState(next);
    }
  };

  return (
    <Field orientation="horizontal" className="w-full max-w-sm">
      <FieldContent>
        <FieldLabel htmlFor={`${id}-alerts`}>Desktop alerts</FieldLabel>
        <FieldDescription id={`${id}-alerts-description`} role="status">
          {state === "waiting"
            ? "Waiting for your browser to allow notifications…"
            : "Show a desktop notification for each new order."}
        </FieldDescription>
        {state === "denied" && (
          <FieldError id={`${id}-alerts-error`}>
            Your browser blocked notifications, so alerts are off. Allow them in
            this site&apos;s settings, then turn this on again.
          </FieldError>
        )}
      </FieldContent>
      <Switch
        id={`${id}-alerts`}
        aria-describedby={
          state === "denied"
            ? `${id}-alerts-description ${id}-alerts-error`
            : `${id}-alerts-description`
        }
        checked={alerts}
        onCheckedChange={(checked) => void change(checked)}
      />
    </Field>
  );
}

export { PermissionGatedSetting };
