"use client";

import * as React from "react";
import { REGEXP_ONLY_DIGITS } from "input-otp";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

// Each resend issues the next demo code; an earlier one now reads as expired.
const CODES = ["482913", "730516", "915204"];
const COOLDOWN = 30;

type Result = "" | "short" | "pending" | "wrong" | "expired" | "accepted";

const MESSAGES: Record<Result, string> = {
  "": "",
  short: "Enter all 6 digits.",
  pending: "Checking code…",
  wrong: "That code didn't match. Check it and try again.",
  expired: "That code has expired. Use the newest code we sent.",
  accepted: "Code accepted.",
};

// Nothing is checked until Verify. A resend starts a new challenge and clears the
// code; an answer that comes back for an older challenge or code is dropped.
function VerifyWithResendCooldown() {
  const id = React.useId();
  const [value, setValue] = React.useState("");
  const [result, setResult] = React.useState<Result>("");
  const [challenge, setChallenge] = React.useState(0);
  const [wait, setWait] = React.useState(COOLDOWN);
  const attempt = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  React.useEffect(() => {
    if (wait === 0) return;
    const tick = setTimeout(() => setWait((left) => left - 1), 1000);
    return () => clearTimeout(tick);
  }, [wait]);

  function change(next: string) {
    attempt.current += 1;
    setValue(next);
    setResult("");
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (result === "pending") return;
    if (value.length < 6) {
      setResult("short");
      return;
    }

    const current = ++attempt.current;
    const code = value;
    setResult("pending");
    timer.current = setTimeout(() => {
      if (current !== attempt.current) return;
      const sent = CODES.indexOf(code);
      setResult(
        sent === challenge ? "accepted" : sent === -1 ? "wrong" : "expired",
      );
    }, 900);
  }

  function resend() {
    attempt.current += 1;
    setChallenge((sent) => Math.min(sent + 1, CODES.length - 1));
    setValue("");
    setResult("");
    setWait(COOLDOWN);
  }

  const invalid = ["short", "wrong", "expired"].includes(result);
  const pending = result === "pending";

  return (
    <form onSubmit={submit} noValidate className="w-fit">
      <Field data-invalid={invalid || undefined}>
        <div className="flex items-center justify-between gap-4">
          <FieldLabel htmlFor={id}>Verification code</FieldLabel>
          <Button
            type="button"
            variant="outline"
            size="xs"
            disabled={wait > 0}
            onClick={resend}
          >
            {wait > 0
              ? `Resend in 0:${String(wait).padStart(2, "0")}`
              : "Resend code"}
          </Button>
        </div>
        <InputOTP
          id={id}
          maxLength={6}
          pattern={REGEXP_ONLY_DIGITS}
          value={value}
          onChange={change}
          readOnly={result === "accepted"}
          aria-invalid={invalid || undefined}
          aria-describedby={`${id}-help ${id}-status`}
        >
          {[0, 3].map((start) => (
            <React.Fragment key={start}>
              {start > 0 && <InputOTPSeparator />}
              <InputOTPGroup>
                {[start, start + 1, start + 2].map((index) => (
                  <InputOTPSlot
                    key={index}
                    index={index}
                    aria-invalid={invalid || undefined}
                  />
                ))}
              </InputOTPGroup>
            </React.Fragment>
          ))}
        </InputOTP>
        <FieldDescription id={`${id}-help`}>
          We sent a 6-digit code to your phone. Demo code: {CODES[challenge]}
        </FieldDescription>
        <p
          id={`${id}-status`}
          role="status"
          className={cn(
            "text-sm",
            invalid ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {MESSAGES[result]}
        </p>
        <Button type="submit" disabled={pending}>
          {pending ? "Verifying…" : "Verify"}
        </Button>
      </Field>
    </form>
  );
}

export { VerifyWithResendCooldown };
