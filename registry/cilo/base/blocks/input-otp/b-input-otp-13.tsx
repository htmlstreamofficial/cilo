"use client";

import * as React from "react";
import { REGEXP_ONLY_DIGITS, REGEXP_ONLY_DIGITS_AND_CHARS } from "input-otp";

import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";

const MODES = {
  app: {
    label: "Authentication code",
    help: "The 6-digit code from your authenticator app.",
    groups: [[0, 1, 2, 3, 4, 5]],
    pattern: REGEXP_ONLY_DIGITS,
    inputMode: "numeric",
    other: "Use a recovery code instead",
  },
  recovery: {
    label: "Recovery code",
    help: "10 letters or digits from your saved recovery codes. Dashes are ignored.",
    groups: [
      [0, 1, 2, 3, 4],
      [5, 6, 7, 8, 9],
    ],
    pattern: REGEXP_ONLY_DIGITS_AND_CHARS,
    inputMode: "text",
    other: "Use your authenticator app instead",
  },
} as const;

function unformat(text: string) {
  return text.replace(/[\s-]/g, "").toUpperCase();
}

// Switching format changes label, help, length and pattern together, clears the
// draft and puts focus back in the code field.
function AuthenticatorOrRecoveryCode() {
  const id = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const switched = React.useRef(false);
  const [mode, setMode] = React.useState<keyof typeof MODES>("app");
  const [value, setValue] = React.useState("");
  const current = MODES[mode];
  const length = current.groups.flat().length;

  React.useEffect(() => {
    if (switched.current) inputRef.current?.focus();
  }, [mode]);

  function toggle() {
    switched.current = true;
    setValue("");
    setMode(mode === "app" ? "recovery" : "app");
  }

  return (
    <div className="flex w-fit flex-col items-start gap-2">
      <Field>
        <FieldLabel htmlFor={id}>{current.label}</FieldLabel>
        <InputOTP
          key={mode}
          ref={inputRef}
          id={id}
          maxLength={length}
          pattern={current.pattern}
          inputMode={current.inputMode}
          pasteTransformer={unformat}
          value={value}
          onChange={(next) => setValue(next.toUpperCase())}
          containerClassName="flex-wrap"
          aria-describedby={`${id}-help`}
        >
          {current.groups.map((slots, group) => (
            <React.Fragment key={slots[0]}>
              {group > 0 && <InputOTPSeparator />}
              <InputOTPGroup>
                {slots.map((index) => (
                  <InputOTPSlot key={index} index={index} />
                ))}
              </InputOTPGroup>
            </React.Fragment>
          ))}
        </InputOTP>
        <FieldDescription id={`${id}-help`}>{current.help}</FieldDescription>
      </Field>
      <Button type="button" variant="link" onClick={toggle}>
        {current.other}
      </Button>
    </div>
  );
}

export { AuthenticatorOrRecoveryCode };
