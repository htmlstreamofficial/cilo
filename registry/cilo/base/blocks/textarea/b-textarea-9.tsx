"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const MIN = 40;

// Nothing is flagged before the first Send: a short reason is refused there and
// focused, then the count follows every edit.
function MinimumLengthTextarea() {
  const id = React.useId();
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const [text, setText] = React.useState("");
  const [tried, setTried] = React.useState(false);
  const [flagged, setFlagged] = React.useState(false);
  const [sent, setSent] = React.useState(false);
  const length = text.trim().length;
  const missing = MIN - length;
  const invalid = tried && missing > 0;

  let status = "";
  if (sent) status = "Refund request sent.";
  else if (flagged && missing <= 0) status = "Enough detail.";

  return (
    <form
      noValidate
      className="grid w-full grid-cols-1 gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
        if (missing > 0) {
          setFlagged(true);
          ref.current?.focus();
          return;
        }
        setSent(true);
      }}
    >
      <Field data-invalid={invalid || undefined}>
        <FieldLabel htmlFor={id}>Why are you asking for a refund?</FieldLabel>
        <Textarea
          ref={ref}
          id={id}
          value={text}
          placeholder="The zip on the jacket broke on the second day."
          aria-invalid={invalid || undefined}
          aria-describedby={`${id}-description${invalid ? ` ${id}-error` : ""}`}
          onChange={(event) => {
            setText(event.target.value);
            setSent(false);
          }}
        />
        <FieldDescription id={`${id}-description`}>
          At least {MIN} characters, so support can act without asking again.
          {invalid
            ? ` ${missing === 1 ? "1 more character" : `${missing} more characters`} needed.`
            : ""}
        </FieldDescription>
        {invalid ? (
          <FieldError id={`${id}-error`}>
            Add a little more detail before sending.
          </FieldError>
        ) : null}
      </Field>
      <div className="flex items-center justify-end gap-3">
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
        <Button type="submit">Send request</Button>
      </div>
    </form>
  );
}

export { MinimumLengthTextarea };
