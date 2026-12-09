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

const LIMIT = 60;
const DRAFT =
  "We followed site-to-office handoffs on twelve mid-size construction projects for one season. Each missed handoff was logged with its cause, the trade involved and the delay it caused. Most delays came from changes agreed on site but never written down; a shared daily note cut them by about a third.";

const words =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter(undefined, { granularity: "word" })
    : null;

// Words as the language sees them: "don't" counts once, punctuation not at
// all, and text in a script written without spaces is still split into words.
function countWords(text: string) {
  if (!words) return text.split(/\s+/).filter(Boolean).length;

  return Array.from(words.segment(text)).filter((part) => part.isWordLike)
    .length;
}

// Going over keeps the text; only Submit raises the error, which then clears
// as soon as the abstract fits again.
function WordLimitTextarea() {
  const id = React.useId();
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const [text, setText] = React.useState(DRAFT);
  const [tried, setTried] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const count = countWords(text);
  const over = count - LIMIT;
  const invalid = tried && over > 0;

  return (
    <form
      noValidate
      className="grid w-full grid-cols-1 gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
        if (over > 0) {
          setStatus("");
          ref.current?.focus();
          return;
        }
        setStatus("Abstract submitted.");
      }}
    >
      <Field data-invalid={invalid || undefined}>
        <FieldLabel htmlFor={id}>Abstract</FieldLabel>
        <Textarea
          ref={ref}
          id={id}
          value={text}
          aria-invalid={invalid || undefined}
          aria-describedby={`${id}-count${invalid ? ` ${id}-error` : ""}`}
          className="max-h-48"
          onChange={(event) => {
            setText(event.target.value);
            setStatus("");
          }}
        />
        <FieldDescription id={`${id}-count`}>
          {over > 0
            ? `${over} ${over === 1 ? "word" : "words"} over the ${LIMIT}-word limit.`
            : `${count} ${count === 1 ? "word" : "words"} of ${LIMIT}.`}
        </FieldDescription>
        {invalid ? (
          <FieldError id={`${id}-error`}>
            Shorten the abstract to {LIMIT} words or fewer.
          </FieldError>
        ) : null}
      </Field>
      <div className="flex items-center justify-end gap-3">
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
        <Button type="submit">Submit</Button>
      </div>
    </form>
  );
}

export { WordLimitTextarea };
