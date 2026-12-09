"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/components/ui/item";

const initialFiles = [
  { name: "site-rules.md", source: "Written by Dana Okafor, Aug 4" },
  { name: "pour-checklist.md", source: "Learned from 6 runs, Sep 2" },
  { name: "quote-terms.md", source: "Learned from the steel run, Sep 9" },
];

// Remove asks in the row itself: the row becomes its own Keep / Remove
// question, and focus stays with the row the reader was working on.
function ItemInlineConfirm() {
  const [files, setFiles] = React.useState(initialFiles);
  const [asking, setAsking] = React.useState<string | null>(null);
  const removeButtons = React.useRef(new Map<string, HTMLButtonElement>());
  const keepButton = React.useRef<HTMLButtonElement>(null);
  const emptyNote = React.useRef<HTMLParagraphElement>(null);
  const focusNext = React.useRef<string | null>(null);
  const questionId = React.useId();

  React.useEffect(() => {
    if (asking) {
      keepButton.current?.focus();
      return;
    }
    if (focusNext.current === null) return;

    const target = removeButtons.current.get(focusNext.current);
    (target ?? emptyNote.current)?.focus();
    focusNext.current = null;
  }, [asking, files]);

  function keep(name: string) {
    focusNext.current = name;
    setAsking(null);
  }

  // Focus moves to the next row's Remove, or the previous one's after the last row.
  function remove(name: string) {
    const index = files.findIndex((file) => file.name === name);
    const neighbour = files[index + 1] ?? files[index - 1];
    focusNext.current = neighbour?.name ?? "";
    setFiles((current) => current.filter((file) => file.name !== name));
    setAsking(null);
  }

  if (files.length === 0) {
    return (
      <p
        ref={emptyNote}
        tabIndex={-1}
        className="w-full max-w-md text-sm text-muted-foreground outline-none"
      >
        No memory files kept.
      </p>
    );
  }

  return (
    <ItemGroup className="max-w-md" aria-label="Memory files">
      {files.map((file) =>
        asking === file.name ? (
          <Item key={file.name} role="listitem" variant="muted">
            <ItemContent>
              <ItemTitle id={questionId}>Remove {file.name}?</ItemTitle>
              <ItemDescription>
                The agent stops knowing what it says on its next run.
              </ItemDescription>
            </ItemContent>
            <ItemActions role="group" aria-labelledby={questionId}>
              <Button
                ref={keepButton}
                variant="outline"
                size="sm"
                onClick={() => keep(file.name)}
              >
                Keep
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => remove(file.name)}
              >
                Remove
              </Button>
            </ItemActions>
          </Item>
        ) : (
          <Item key={file.name} role="listitem" variant="outline">
            <ItemContent>
              <ItemTitle>{file.name}</ItemTitle>
              <ItemDescription>{file.source}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Button
                ref={(node) => {
                  if (node) removeButtons.current.set(file.name, node);
                  else removeButtons.current.delete(file.name);
                }}
                variant="ghost"
                size="sm"
                aria-label={`Remove ${file.name}`}
                onClick={() => setAsking(file.name)}
              >
                Remove
              </Button>
            </ItemActions>
          </Item>
        ),
      )}
    </ItemGroup>
  );
}

export { ItemInlineConfirm };
