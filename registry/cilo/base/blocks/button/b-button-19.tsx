"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

// Sending cannot be taken back, so the button stays sent: same place, a check
// and "Sent to Ana", disabled, its live label announcing the result.
function SentButton() {
  const [sent, setSent] = React.useState(false);
  // Set when the press dropped its focus to the page: the block takes it and reads the
  // result, so the live label keeps quiet.
  const [landed, setLanded] = React.useState(false);
  const root = React.useRef<HTMLDivElement>(null);

  React.useLayoutEffect(() => {
    if (landed) root.current?.focus({ preventScroll: true });
  }, [landed]);

  return (
    <div ref={root} tabIndex={-1} className="outline-none">
      <Button
        variant={sent ? "secondary" : "default"}
        disabled={sent}
        onClick={(event) => {
          const active = document.activeElement;
          setLanded(
            !active ||
              active === document.body ||
              active === event.currentTarget,
          );
          setSent(true);
        }}
      >
        {sent ? (
          <IconPlaceholder
            lucide="CheckIcon"
            hugeicons="Tick02Icon"
            phosphor="CheckIcon"
            tabler="IconCheck"
            remixicon="RiCheckLine"
            data-icon="inline-start"
          />
        ) : (
          <IconPlaceholder
            lucide="SendIcon"
            hugeicons="SentIcon"
            phosphor="PaperPlaneRightIcon"
            tabler="IconSend"
            remixicon="RiSendPlaneLine"
            data-icon="inline-start"
          />
        )}
        <span aria-live={landed ? undefined : "polite"}>
          {sent ? "Sent to Ana" : "Send to Ana"}
        </span>
      </Button>
    </div>
  );
}

export { SentButton };
