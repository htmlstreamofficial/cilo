"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

function subscribe() {
  return () => {};
}

function useApplePlatform() {
  return React.useSyncExternalStore(
    subscribe,
    () => {
      const nav = navigator as Navigator & {
        userAgentData?: { platform?: string };
      };

      return /Mac|iPhone|iPad/i.test(
        nav.userAgentData?.platform ?? nav.platform,
      );
    },
    () => false,
  );
}

function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.matches("input, textarea, select, [role=textbox]"))
  );
}

const TAGS = ["Design", "Research", "Billing"];

// Undo and its shortcut share one availability: with nothing to undo the button is
// disabled and the keys do nothing, while a text field keeps its own undo.
function KbdUndoShortcut() {
  const [tags, setTags] = React.useState(TAGS);
  const [removed, setRemoved] = React.useState<{ tag: string; at: number }[]>(
    [],
  );
  const [status, setStatus] = React.useState("Nothing to undo yet");
  const apple = useApplePlatform();
  const listRef = React.useRef<HTMLUListElement>(null);
  const undoRef = React.useRef<HTMLButtonElement>(null);
  // The tag whose Remove takes the focus a press drops: -1 for Undo.
  const focusTag = React.useRef<number | null>(null);

  // A removed tag takes its button away and the last undo turns Undo off, so the focus they
  // drop goes to the tag now in that place, else Undo; focus held elsewhere stays.
  React.useLayoutEffect(() => {
    const index = focusTag.current;
    if (index === null) return;
    focusTag.current = null;
    const active = document.activeElement;
    if (active && active !== document.body && !active.matches(":disabled"))
      return;
    if (index < 0) undoRef.current?.focus({ preventScroll: true });
    else
      listRef.current
        ?.querySelectorAll<HTMLButtonElement>("button")
        [index]?.focus({ preventScroll: true });
  });

  function remove(tag: string) {
    const at = tags.indexOf(tag);
    focusTag.current = tags.length > 1 ? Math.min(at, tags.length - 2) : -1;
    setRemoved((stack) => [...stack, { tag, at }]);
    setTags((list) => list.filter((item) => item !== tag));
    setStatus(`Removed "${tag}"`);
  }

  const undo = React.useCallback(() => {
    const last = removed[removed.length - 1];
    if (!last) return;

    if (removed.length === 1) focusTag.current = last.at;
    setRemoved((stack) => stack.slice(0, -1));
    setTags((list) => [
      ...list.slice(0, last.at),
      last.tag,
      ...list.slice(last.at),
    ]);
    setStatus(`Restored "${last.tag}"`);
  }, [removed]);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || isEditable(event.target)) return;
      if (
        event.key.toLowerCase() === "z" &&
        (event.metaKey || event.ctrlKey) &&
        !event.shiftKey &&
        !event.altKey
      ) {
        event.preventDefault();
        undo();
      }
    }
    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [undo]);

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <ul
        ref={listRef}
        aria-label="Tags"
        className="flex min-h-8 flex-wrap gap-2"
      >
        {tags.map((tag) => (
          <li key={tag}>
            <Button
              variant="outline"
              size="sm"
              aria-label={`Remove ${tag}`}
              onClick={() => remove(tag)}
            >
              {tag}
              <IconPlaceholder
                data-icon="inline-end"
                lucide="XIcon"
                hugeicons="Cancel01Icon"
                phosphor="XIcon"
                tabler="IconX"
                remixicon="RiCloseLine"
              />
            </Button>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          ref={undoRef}
          variant="outline"
          disabled={removed.length === 0}
          aria-keyshortcuts={apple ? "Meta+Z" : "Control+Z"}
          onClick={undo}
        >
          Undo
          <KbdGroup aria-hidden="true" data-icon="inline-end">
            <Kbd>{apple ? "⌘" : "Ctrl"}</Kbd>
            <Kbd>Z</Kbd>
          </KbdGroup>
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
      </div>
    </div>
  );
}

export { KbdUndoShortcut };
