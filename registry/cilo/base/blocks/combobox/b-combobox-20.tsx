"use client";

import * as React from "react";

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";

type Source = {
  name: string;
  kind: string;
};

const SOURCES: Source[] = [
  { name: "Budget board", kind: "Board" },
  { name: "Bid tracker", kind: "Board" },
  { name: "Site photos", kind: "Folder" },
  { name: "Spec sheet", kind: "File" },
  { name: "Maya Chen", kind: "Person" },
];

type Mention = {
  start: number;
  end: number;
  query: string;
};

// The "@word" the caret is in: an @ at the start or after a space, then no space up to the caret.
function mentionAt(text: string, caret: number): Mention | null {
  const match = /(?:^|\s)@(\S*)$/.exec(text.slice(0, caret));
  if (!match) return null;

  const query = match[1] ?? "";

  return { start: caret - query.length - 1, end: caret, query };
}

// The input holds the whole sentence; the popup opens only while the caret
// sits in an @word (re-read on every caret move), and a pick replaces that word.
function MentionCombobox() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [text, setText] = React.useState("");
  const [mention, setMention] = React.useState<Mention | null>(null);

  const matches = mention
    ? SOURCES.filter((source) =>
        source.name.toLowerCase().includes(mention.query.toLowerCase()),
      )
    : [];

  function readCaret() {
    const input = inputRef.current;
    if (!input) return;
    setMention(
      mentionAt(input.value, input.selectionStart ?? input.value.length),
    );
  }

  function pick(source: Source | null) {
    if (!source || !mention) return;
    const inserted = `@${source.name} `;
    const caret = mention.start + inserted.length;
    setText(text.slice(0, mention.start) + inserted + text.slice(mention.end));
    setMention(null);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
      inputRef.current?.setSelectionRange(caret, caret);
    });
  }

  return (
    <Combobox<Source>
      items={SOURCES}
      filteredItems={matches}
      itemToStringLabel={(source) => source.name}
      value={null}
      onValueChange={pick}
      inputValue={text}
      onInputValueChange={(value, details) => {
        // Base UI also writes the picked label or clears on Escape; only typing counts.
        if (details.reason !== "input-change") return;
        setText(value);
        readCaret();
      }}
      open={mention !== null}
      onOpenChange={(open) => {
        if (!open) setMention(null);
      }}
      autoHighlight
    >
      <ComboboxInput
        ref={inputRef}
        showTrigger={false}
        onSelect={readCaret}
        aria-label="Message"
        placeholder="Type @ to add a source…"
        className="w-full max-w-sm"
      />
      <ComboboxContent>
        <ComboboxEmpty>No sources match.</ComboboxEmpty>
        <ComboboxList>
          {(source: Source) => (
            <ComboboxItem key={source.name} value={source}>
              <span className="flex-1">{source.name}</span>
              <span className="text-xs text-muted-foreground">
                {source.kind}
              </span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

export { MentionCombobox };
