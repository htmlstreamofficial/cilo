"use client";

import * as React from "react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const SEATS_LEFT = 3;

function parseEmails(text: string) {
  const valid = text
    .split(/[\s,;]+/)
    .filter((part) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(part));

  return new Set(valid.map((email) => email.toLowerCase()));
}

// The description sets the addresses parsed so far beside the seats left;
// past the limit the field turns invalid and the error says how many to remove.
function FieldEmailList() {
  const id = React.useId();
  const [text, setText] = React.useState("");
  const count = parseEmails(text).size;
  const over = count - SEATS_LEFT;

  return (
    <Field data-invalid={over > 0 || undefined} className="w-full max-w-sm">
      <FieldLabel htmlFor={`${id}-email-list`}>Invite by email</FieldLabel>
      <Textarea
        id={`${id}-email-list`}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="ana@example.com, li@example.com"
        aria-invalid={over > 0 || undefined}
        aria-describedby={
          over > 0
            ? `${id}-email-list-count ${id}-email-list-error`
            : `${id}-email-list-count`
        }
      />
      <FieldDescription id={`${id}-email-list-count`}>
        {count} {count === 1 ? "address" : "addresses"} · {SEATS_LEFT} open
        seats
      </FieldDescription>
      {over > 0 && (
        <FieldError id={`${id}-email-list-error`}>
          Remove {over} {over === 1 ? "address" : "addresses"} or buy more
          seats.
        </FieldError>
      )}
    </Field>
  );
}

export { FieldEmailList };
