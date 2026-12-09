"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";

const answers = [
  "Two RFIs are open on the Level 2 deck. Both wait on the structural engineer.",
  "Five RFIs closed this week. Two on the Level 2 deck stay open with the structural engineer.",
  "Open: 2 (Level 2 deck, with the structural engineer). Closed this week: 5.",
];

// One reply keeps its place while its versions page in the footer; a new
// version arrives after a moment and is selected, and the status says which.
function MessageResponseVersions() {
  const [versions, setVersions] = React.useState(answers.slice(0, 2));
  const [index, setIndex] = React.useState(1);
  const [busy, setBusy] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const earlier = React.useRef<HTMLButtonElement>(null);
  const later = React.useRef<HTMLButtonElement>(null);
  const paged = React.useRef(false);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  // A page to the first or last version turns its own button off, so the focus it dropped goes
  // on to the other; focus held elsewhere stays.
  React.useLayoutEffect(() => {
    if (!paged.current) return;
    paged.current = false;
    const active = document.activeElement;
    if (!active || active === document.body || active.matches(":disabled"))
      (index === 0 ? later : earlier).current?.focus();
  }, [index]);

  function show(next: number, total = versions.length) {
    setIndex(next);
    setStatus(`Version ${next + 1} of ${total}`);
  }

  function regenerate() {
    setBusy(true);
    setStatus("Regenerating");
    timer.current = setTimeout(() => {
      const total = versions.length + 1;

      setVersions((current) => [
        ...current,
        answers[current.length % answers.length]!,
      ]);
      setBusy(false);
      show(total - 1, total);
    }, 1200);
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      <Message align="end">
        <MessageContent>
          <Bubble>
            <BubbleContent>Summarise the RFI log for the client.</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      <Message>
        <MessageContent>
          <Bubble variant="ghost" aria-busy={busy}>
            <BubbleContent>{versions[index]}</BubbleContent>
          </Bubble>
          <MessageFooter>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={
                  index > 0 ? `Show version ${index}` : "No earlier version"
                }
                ref={earlier}
                disabled={index === 0}
                onClick={() => {
                  paged.current = true;
                  show(index - 1);
                }}
              >
                <IconPlaceholder
                  lucide="ChevronLeftIcon"
                  tabler="IconChevronLeft"
                  hugeicons="ArrowLeft01Icon"
                  phosphor="CaretLeftIcon"
                  remixicon="RiArrowLeftSLine"
                />
              </Button>
              <span className="tabular-nums">
                {index + 1} of {versions.length}
              </span>
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={
                  index < versions.length - 1
                    ? `Show version ${index + 2}`
                    : "No later version"
                }
                ref={later}
                disabled={index === versions.length - 1}
                onClick={() => {
                  paged.current = true;
                  show(index + 1);
                }}
              >
                <IconPlaceholder
                  lucide="ChevronRightIcon"
                  tabler="IconChevronRight"
                  hugeicons="ArrowRight01Icon"
                  phosphor="CaretRightIcon"
                  remixicon="RiArrowRightSLine"
                />
              </Button>
              <Button
                variant="outline"
                size="xs"
                disabled={busy}
                className="ms-1"
                onClick={regenerate}
              >
                <IconPlaceholder
                  data-icon="inline-start"
                  lucide="RefreshCcwIcon"
                  tabler="IconRefresh"
                  hugeicons="RefreshIcon"
                  phosphor="ArrowCounterClockwiseIcon"
                  remixicon="RiRefreshLine"
                />
                {busy ? "Regenerating…" : "Regenerate"}
              </Button>
              <span role="status" className="sr-only">
                {status}
              </span>
            </div>
          </MessageFooter>
        </MessageContent>
      </Message>
    </div>
  );
}

export { MessageResponseVersions };
