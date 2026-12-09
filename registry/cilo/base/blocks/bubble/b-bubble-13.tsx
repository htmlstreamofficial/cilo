"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";

type Delivery = "failed" | "sending" | "delivered";

function resend() {
  return new Promise<void>((resolve) => setTimeout(resolve, 800));
}

// A failed message keeps its text and gains a way out: "not delivered" in
// words, Retry beside it; the colour follows the state, never carries it alone.
function FailedMessageBubble({
  send = resend,
}: {
  send?: () => Promise<void>;
}) {
  const [delivery, setDelivery] = React.useState<Delivery>("failed");
  const messageRef = React.useRef<HTMLDivElement>(null);

  // Retry is disabled while sending; once it goes, focus lands on the
  // delivered message.
  React.useEffect(() => {
    if (delivery === "delivered") messageRef.current?.focus();
  }, [delivery]);

  async function retry() {
    setDelivery("sending");
    try {
      await send();
      setDelivery("delivered");
    } catch {
      setDelivery("failed");
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Bubble variant="muted">
        <span className="sr-only">Dana:</span>
        <BubbleContent>Did you push the fix?</BubbleContent>
      </Bubble>
      <Bubble
        variant={delivery === "failed" ? "destructive" : "default"}
        align="end"
      >
        <span className="sr-only">You:</span>
        <BubbleContent ref={messageRef} tabIndex={-1}>
          Yes, it&apos;s on main now.
        </BubbleContent>
        <div className="flex items-center gap-2 self-end text-xs text-muted-foreground">
          <span role="status">
            {delivery === "failed" && "Not delivered"}
            {delivery === "sending" && "Sending…"}
            {delivery === "delivered" && "Delivered"}
          </span>
          {delivery !== "delivered" ? (
            <Button
              variant="ghost"
              size="sm"
              disabled={delivery === "sending"}
              onClick={retry}
            >
              <IconPlaceholder
                lucide="RefreshCwIcon"
                hugeicons="RefreshIcon"
                phosphor="ArrowsClockwiseIcon"
                tabler="IconRefresh"
                remixicon="RiRefreshLine"
                data-icon="inline-start"
                className={cn(delivery === "sending" && "animate-spin")}
              />
              Retry
            </Button>
          ) : null}
        </div>
      </Bubble>
    </div>
  );
}

export { FailedMessageBubble };
