"use client";

import * as React from "react";

import {
  Menubar,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { Textarea } from "@/components/ui/textarea";

type Range = { start: number; end: number };

const TRANSFORMS = [
  { label: "Uppercase", apply: (text: string) => text.toUpperCase() },
  { label: "Lowercase", apply: (text: string) => text.toLowerCase() },
  { label: "Wrap in Quotes", apply: (text: string) => `“${text}”` },
];

// The commands read the selection the editor had before the menu opened, then
// hand focus back to the editor with the changed text still selected.
function MenubarSelectionEdit() {
  const editor = React.useRef<HTMLTextAreaElement>(null);
  const toEditor = React.useRef(false);
  const pending = React.useRef<Range | null>(null);
  const [text, setText] = React.useState(
    "Ship the release notes on Friday after the review.",
  );
  const [selection, setSelection] = React.useState<Range>({
    start: 0,
    end: 0,
  });
  const hasSelection = selection.end > selection.start;

  // Only a command puts the selection back; typing keeps the caret where it is.
  React.useLayoutEffect(() => {
    if (!pending.current) return;
    editor.current?.setSelectionRange(
      pending.current.start,
      pending.current.end,
    );
    pending.current = null;
  }, [text, selection]);

  function run(next: string, range: Range) {
    toEditor.current = true;
    pending.current = range;
    setText(next);
    setSelection(range);
  }

  function transform(apply: (value: string) => string) {
    const { start, end } = selection;
    const changed = apply(text.slice(start, end));
    run(text.slice(0, start) + changed + text.slice(end), {
      start,
      end: start + changed.length,
    });
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Menubar className="w-fit">
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent
            className="w-52"
            finalFocus={() => {
              const next = toEditor.current ? editor.current : true;
              toEditor.current = false;
              return next;
            }}
          >
            <MenubarGroup>
              <MenubarItem
                onClick={() => run(text, { start: 0, end: text.length })}
              >
                Select All
              </MenubarItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel>
                {hasSelection ? "Selection" : "Select text to change it"}
              </MenubarLabel>
              {TRANSFORMS.map(({ label, apply }) => (
                <MenubarItem
                  key={label}
                  disabled={!hasSelection}
                  onClick={() => transform(apply)}
                >
                  {label}
                </MenubarItem>
              ))}
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <Textarea
        ref={editor}
        aria-label="Note"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onSelect={(event) =>
          setSelection({
            start: event.currentTarget.selectionStart,
            end: event.currentTarget.selectionEnd,
          })
        }
      />
    </div>
  );
}

export { MenubarSelectionEdit };
