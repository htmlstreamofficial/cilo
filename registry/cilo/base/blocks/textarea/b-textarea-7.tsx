"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

const LIMIT = 280;

const graphemes =
  typeof Intl !== "undefined" && "Segmenter" in Intl
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;

// The longest start of the text that fits in `room` code units (maxLength's
// unit), never splitting an emoji or an accented letter.
function fitText(text: string, room: number) {
  if (text.length <= room) return text;
  const parts = graphemes
    ? Array.from(graphemes.segment(text), (part) => part.segment)
    : Array.from(text);
  let fitted = "";
  for (const part of parts) {
    if (fitted.length + part.length > room) break;
    fitted += part;
  }

  return fitted;
}

// A hard limit: a paste that doesn't fit goes in up to the limit and the
// status says how much was left out, so nothing is cut without a word.
function PasteCutAtLimit() {
  const id = React.useId();
  const [text, setText] = React.useState("");
  const [notice, setNotice] = React.useState("");
  const caret = React.useRef<number | null>(null);
  const ref = React.useRef<HTMLTextAreaElement>(null);
  const left = LIMIT - text.length;

  React.useLayoutEffect(() => {
    if (caret.current === null || !ref.current) return;
    ref.current.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  }, [text]);

  function handlePaste(event: React.ClipboardEvent<HTMLTextAreaElement>) {
    const pasted = event.clipboardData.getData("text/plain");
    const { selectionStart: start, selectionEnd: end } = event.currentTarget;
    const room = LIMIT - (text.length - (end - start));
    if (pasted.length <= room) return;

    event.preventDefault();
    const fitted = fitText(pasted, room);
    const dropped = pasted.length - fitted.length;
    caret.current = start + fitted.length;
    setText(text.slice(0, start) + fitted + text.slice(end));
    setNotice(
      `${dropped.toLocaleString("en-US")} pasted ${dropped === 1 ? "character was" : "characters were"} not added.`,
    );
  }

  return (
    <Field>
      <FieldLabel htmlFor={id}>Summary</FieldLabel>
      <Textarea
        ref={ref}
        id={id}
        value={text}
        maxLength={LIMIT}
        placeholder="What changed on site today?"
        aria-describedby={`${id}-description`}
        onPaste={handlePaste}
        onChange={(event) => {
          setText(event.target.value);
          setNotice("");
        }}
      />
      <FieldDescription id={`${id}-description`}>
        Up to {LIMIT} characters; an emoji can count as two.{" "}
        {left === 1 ? "1 character left." : `${left} characters left.`}
      </FieldDescription>
      <p role="status" className="text-sm text-muted-foreground">
        {notice}
      </p>
    </Field>
  );
}

export { PasteCutAtLimit };
