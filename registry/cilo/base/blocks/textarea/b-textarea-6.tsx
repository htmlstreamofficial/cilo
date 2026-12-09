"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

// A rough estimate is enough for a note: about four characters per token.
function estimateTokens(text: string) {
  return text.trim() ? Math.max(1, Math.round(text.length / 4)) : 0;
}

// The note follows the text (a cost, not a limit; not aria-live), and the field
// stops growing at 12rem so a long memory scrolls inside it, the note still near.
function TextareaWithCostNote() {
  const id = React.useId();
  const [text, setText] = React.useState("");
  const tokens = estimateTokens(text);

  return (
    <Field>
      <FieldLabel htmlFor={id}>What the agent should remember</FieldLabel>
      <Textarea
        id={id}
        placeholder="Deliveries to gate B only before 7 am."
        value={text}
        onChange={(event) => setText(event.target.value)}
        aria-describedby={`${id}-description`}
        className="max-h-48"
      />
      <FieldDescription id={`${id}-description`}>
        {tokens > 0
          ? `About ${tokens.toLocaleString("en-US")} ${tokens === 1 ? "token" : "tokens"}, carried on every run.`
          : "Whatever goes in here is carried on every run."}
      </FieldDescription>
    </Field>
  );
}

export { TextareaWithCostNote };
