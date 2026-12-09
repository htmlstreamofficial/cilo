"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";

const WORDS = ["AUTUMN", "WELCOME", "THANKS", "MARKET", "FRIENDS"];
const AMOUNTS = [10, 15, 20];

// Typed codes are uppercased with the caret kept in place (IME text is left
// alone); Generate fills in one that is easy to say and announces it.
function GenerateCodeInputGroup() {
  const id = React.useId();
  const [code, setCode] = React.useState("");
  const [status, setStatus] = React.useState("");
  const turn = React.useRef(0);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const caret = React.useRef<[number, number] | null>(null);

  React.useLayoutEffect(() => {
    if (!caret.current) return;
    inputRef.current?.setSelectionRange(...caret.current);
    caret.current = null;
  }, [code]);

  const generate = () => {
    const i = turn.current++;
    const next = `${WORDS[i % WORDS.length]}${AMOUNTS[i % AMOUNTS.length]}`;
    setCode(next);
    setStatus(`Generated ${next}`);
  };

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor={`${id}-code`}>Discount code</Label>
      <InputGroup>
        <InputGroupInput
          id={`${id}-code`}
          value={code}
          placeholder="e.g. AUTUMN15"
          autoComplete="off"
          spellCheck={false}
          ref={inputRef}
          onChange={(e) => {
            const { value, selectionStart, selectionEnd } = e.target;
            if ((e.nativeEvent as InputEvent).isComposing) {
              setCode(value);
              return;
            }

            caret.current = [selectionStart ?? 0, selectionEnd ?? 0];
            setCode(value.toUpperCase());
          }}
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={generate}>
            <IconPlaceholder
              lucide="ShuffleIcon"
              hugeicons="ShuffleIcon"
              phosphor="ShuffleIcon"
              tabler="IconArrowsShuffle"
              remixicon="RiShuffleLine"
              data-icon="inline-start"
            />
            Generate
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}

export { GenerateCodeInputGroup };
