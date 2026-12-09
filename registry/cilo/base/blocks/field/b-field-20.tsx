"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const TAKEN = new Set(["SPRING10", "WELCOME", "FREESHIP"]);

function normalize(code: string) {
  return code.trim().toUpperCase();
}

// A real app asks the server, debounced, and ignores an answer for an older code.
function conflictError(code: string) {
  const key = normalize(code);

  return TAKEN.has(key) ? `${key} is already a code. Pick another.` : null;
}

function codeError(code: string) {
  if (!code.trim()) return "Enter a code.";

  return conflictError(code);
}

function percentError(percent: string) {
  const text = percent.trim();
  if (!text) return "Enter a percentage.";
  const value = Number(text);
  if (!/^\d+$/.test(text) || value < 1 || value > 90) {
    return "Enter a whole number from 1 to 90.";
  }

  return null;
}

// A taken code errs while typing; a missing or malformed value waits for the first
// submit, after which every error follows the input. Nothing validates on blur.
function ValidationTimingForm() {
  const [code, setCode] = React.useState("");
  const [percent, setPercent] = React.useState("");
  const [tried, setTried] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const codeRef = React.useRef<HTMLInputElement>(null);
  const percentRef = React.useRef<HTMLInputElement>(null);
  const codeId = React.useId();
  const percentId = React.useId();
  const shownCode = tried ? codeError(code) : conflictError(code);
  const shownPercent = tried ? percentError(percent) : null;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const codeProblem = codeError(code);
    const percentProblem = percentError(percent);
    if (codeProblem || percentProblem) {
      setTried(true);
      setStatus("");
      (codeProblem ? codeRef : percentRef).current?.focus();
      return;
    }

    setStatus(`${normalize(code)} created: ${Number(percent)}% off.`);
    setCode("");
    setPercent("");
    setTried(false);
  }

  return (
    <form onSubmit={submit} noValidate className="w-full max-w-sm">
      <FieldGroup>
        <Field data-invalid={shownCode ? true : undefined}>
          <FieldLabel htmlFor={codeId}>Code</FieldLabel>
          <Input
            id={codeId}
            ref={codeRef}
            autoComplete="off"
            required
            value={code}
            aria-invalid={shownCode ? true : undefined}
            aria-describedby={
              shownCode ? `${codeId}-desc ${codeId}-error` : `${codeId}-desc`
            }
            onChange={(event) => {
              setCode(event.target.value);
              setStatus("");
            }}
          />
          <FieldDescription id={`${codeId}-desc`}>
            Customers type it at checkout.
          </FieldDescription>
          {shownCode && (
            <FieldError id={`${codeId}-error`}>{shownCode}</FieldError>
          )}
        </Field>
        <Field data-invalid={shownPercent ? true : undefined}>
          <FieldLabel htmlFor={percentId}>Percent off</FieldLabel>
          <Input
            id={percentId}
            ref={percentRef}
            inputMode="numeric"
            autoComplete="off"
            required
            value={percent}
            aria-invalid={shownPercent ? true : undefined}
            aria-describedby={
              shownPercent
                ? `${percentId}-desc ${percentId}-error`
                : `${percentId}-desc`
            }
            onChange={(event) => {
              setPercent(event.target.value);
              setStatus("");
            }}
          />
          <FieldDescription id={`${percentId}-desc`}>1 to 90.</FieldDescription>
          {shownPercent && (
            <FieldError id={`${percentId}-error`}>{shownPercent}</FieldError>
          )}
        </Field>
        <Field orientation="horizontal">
          <Button type="submit">Create code</Button>
          <p role="status" className="text-sm text-muted-foreground">
            {status}
          </p>
        </Field>
      </FieldGroup>
    </form>
  );
}

export { ValidationTimingForm };
