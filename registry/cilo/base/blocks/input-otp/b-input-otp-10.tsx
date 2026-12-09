"use client";

import * as React from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";

import { cn } from "@/lib/utils";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const ACCEPTED = "246810";

// A full code starts a check, also when a paste replaces a full one (onComplete would
// not fire); any edit makes a running check stale. A wrong code stays, selected.
function AutoVerifyOnCompletion() {
  const id = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [value, setValue] = React.useState("");
  const [state, setState] = React.useState<
    "idle" | "pending" | "wrong" | "accepted"
  >("idle");
  const check = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function change(next: string) {
    check.current += 1;
    setValue(next);
    setState("idle");
    if (next.length === 6) verify(next);
  }

  function verify(code: string) {
    const attempt = ++check.current;
    setState("pending");
    timer.current = setTimeout(() => {
      if (attempt !== check.current) return;
      if (code === ACCEPTED) {
        setState("accepted");
        return;
      }

      setState("wrong");
      inputRef.current?.setSelectionRange(0, code.length);
    }, 900);
  }

  const wrong = state === "wrong";

  return (
    <Field className="w-fit" data-invalid={wrong || undefined}>
      <FieldLabel htmlFor={id}>Verification code</FieldLabel>
      <InputOTP
        ref={inputRef}
        id={id}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={change}
        readOnly={state === "accepted"}
        aria-invalid={wrong || undefined}
        aria-describedby={`${id}-help ${id}-status`}
      >
        <InputOTPGroup>
          {Array.from({ length: 6 }, (_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              aria-invalid={wrong || undefined}
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      <FieldDescription id={`${id}-help`}>
        Enter the 6-digit code from your text message. In this demo {ACCEPTED}{" "}
        is accepted.
      </FieldDescription>
      <p
        id={`${id}-status`}
        role="status"
        className={cn(
          "text-sm",
          wrong ? "text-destructive" : "text-muted-foreground",
        )}
      >
        {state === "pending" && "Checking code…"}
        {wrong &&
          "That code didn't match. Check the latest message and try again."}
        {state === "accepted" && "Code accepted."}
      </p>
    </Field>
  );
}

export { AutoVerifyOnCompletion };
