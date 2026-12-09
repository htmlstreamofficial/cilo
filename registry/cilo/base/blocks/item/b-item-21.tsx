"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";

const MESSAGES = [
  {
    id: "m1",
    subject: "Pour schedule moved",
    from: "Dana Okafor",
    time: "9:14",
  },
  {
    id: "m2",
    subject: "Steel delivery confirmed",
    from: "Northline Supply",
    time: "8:52",
  },
  {
    id: "m3",
    subject: "Inspection booked for Thu",
    from: "City permits",
    time: "Yesterday",
  },
];

// Each row has two targets: the checkbox selects, the subject link opens. The
// count and Archive belong to the list, so they sit above it, not in a row.
function CheckedAndOpenedRows() {
  const [messages, setMessages] = React.useState(MESSAGES);
  const [checked, setChecked] = React.useState<Set<string>>(new Set());
  const [status, setStatus] = React.useState("");
  const listRef = React.useRef<HTMLDivElement>(null);
  const emptyRef = React.useRef<HTMLParagraphElement>(null);
  // The row whose checkbox takes the focus Archive drops: -1 for the empty line.
  const focusRow = React.useRef<number | null>(null);

  // Archive turns off under its focus, which goes to the row now in the first archived
  // row's place, else the one before it; focus held elsewhere stays.
  React.useLayoutEffect(() => {
    const index = focusRow.current;
    if (index === null) return;
    focusRow.current = null;
    const active = document.activeElement;
    if (active && active !== document.body && !active.matches(":disabled"))
      return;
    if (index < 0) emptyRef.current?.focus({ preventScroll: true });
    else
      listRef.current
        ?.querySelectorAll<HTMLElement>("[data-slot=checkbox]")
        [index]?.focus({ preventScroll: true });
  });

  function toggle(id: string, on: boolean) {
    setChecked((current) => {
      const next = new Set(current);
      if (on) next.add(id);
      else next.delete(id);

      return next;
    });
  }

  // Archive is disabled until a row is checked again; the status says what went.
  function archive() {
    const count = checked.size;
    // Every row above the first archived one stays, so its index is the row now in its place.
    const first = messages.findIndex((m) => checked.has(m.id));
    const kept = messages.length - count;
    focusRow.current = kept === 0 ? -1 : Math.min(first, kept - 1);
    setMessages((current) => current.filter((m) => !checked.has(m.id)));
    setChecked(new Set());
    setStatus(`Archived ${count} ${count === 1 ? "message" : "messages"}.`);
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">{checked.size} selected</p>
        <Button
          variant="outline"
          size="sm"
          disabled={checked.size === 0}
          onClick={archive}
        >
          Archive{checked.size > 0 && ` ${checked.size}`}
        </Button>
      </div>
      {messages.length > 0 ? (
        <ItemGroup ref={listRef} aria-label="Inbox">
          {messages.map((message) => {
            const isChecked = checked.has(message.id);

            return (
              <Item
                key={message.id}
                role="listitem"
                size="sm"
                variant={isChecked ? "muted" : "default"}
              >
                <ItemMedia>
                  <Checkbox
                    aria-label={`Select: ${message.subject}`}
                    checked={isChecked}
                    onCheckedChange={(on) => toggle(message.id, on)}
                  />
                </ItemMedia>
                <ItemContent>
                  <ItemTitle>
                    <a
                      href={`#${message.id}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {message.subject}
                    </a>
                  </ItemTitle>
                  <ItemDescription>
                    {message.from} · {message.time}
                  </ItemDescription>
                </ItemContent>
              </Item>
            );
          })}
        </ItemGroup>
      ) : (
        <p
          ref={emptyRef}
          tabIndex={-1}
          className="text-sm text-muted-foreground outline-none"
        >
          Inbox is empty.
        </p>
      )}
      <p role="status" className="sr-only">
        {status}
      </p>
    </div>
  );
}

export { CheckedAndOpenedRows };
