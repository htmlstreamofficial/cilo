"use client";

import * as React from "react";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function clean(text: string) {
  return text.toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// The input keeps only capitals and digits as you type, and puts the caret back
// right after what was typed; an input method's text is cleaned once it ends.
function InputCleaned() {
  const id = React.useId();
  const [code, setCode] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const caret = React.useRef<number | null>(null);
  const composing = React.useRef(false);

  function update(input: HTMLInputElement) {
    const at = clean(
      input.value.slice(0, input.selectionStart ?? input.value.length),
    ).length;
    const next = clean(input.value);
    // A dropped character leaves the state unchanged, so React will not re-render.
    if (next === code) {
      input.value = next;
      input.setSelectionRange(at, at);
      return;
    }
    caret.current = at;
    setCode(next);
  }

  React.useLayoutEffect(() => {
    if (caret.current === null) return;
    inputRef.current?.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  });

  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor={`${id}-code`}>Discount code</FieldLabel>
      <Input
        id={`${id}-code`}
        aria-describedby={`${id}-rule`}
        ref={inputRef}
        value={code}
        onChange={(event) => {
          if (composing.current) setCode(event.currentTarget.value);
          else update(event.currentTarget);
        }}
        onCompositionStart={() => {
          composing.current = true;
        }}
        onCompositionEnd={(event) => {
          composing.current = false;
          update(event.currentTarget);
        }}
        autoCapitalize="characters"
        autoComplete="off"
        spellCheck={false}
      />
      <FieldDescription id={`${id}-rule`}>
        Letters and digits only, e.g. SPRING25. We capitalize them for you.
      </FieldDescription>
    </Field>
  );
}

export { InputCleaned };
