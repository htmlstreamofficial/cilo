"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const PAGE = { id: "pricing-page", name: "Pricing page" };

type Status = "idle" | "publishing" | "published" | "failed";

// Stand-in for the real publish request.
function publishPage() {
  return new Promise<void>((resolve) => setTimeout(resolve, 3000));
}

// Closing the pending toast only dismisses it: the button and the status line keep the operation.
function ToastCloseWithoutCancelling({
  publish = publishPage,
}: {
  publish?: () => Promise<void>;
}) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [reason, setReason] = React.useState("");
  const busy = React.useRef(false);
  const toastClosed = React.useRef(false);
  const toastId = `publish-${PAGE.id}`;

  async function run() {
    if (busy.current) return;
    busy.current = true;
    toastClosed.current = false;
    setStatus("publishing");
    toast.add({
      id: toastId,
      type: "loading",
      title: `Publishing "${PAGE.name}"`,
      description: "Closing this won't stop publishing.",
      timeout: 0,
      onClose: () => {
        toastClosed.current = true;
      },
    });
    try {
      await publish();
      setStatus("published");
      // A closed toast stays closed on success: the status line already shows the result.
      if (!toastClosed.current) {
        toast.update(toastId, {
          type: "success",
          title: `"${PAGE.name}" is live`,
          description: "Visitors see the new version now.",
          timeout: 5000,
          onClose: undefined,
        });
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Something went wrong.";
      setReason(message);
      setStatus("failed");
      const failure = {
        type: "error",
        title: `"${PAGE.name}" wasn't published`,
        description: message,
        priority: "high" as const,
        timeout: 5000,
        onClose: undefined,
      };
      // A failure needs action, so it returns as a new toast even after the pending one was closed.
      if (toastClosed.current) toast.add({ id: toastId, ...failure });
      else toast.update(toastId, failure);
    } finally {
      busy.current = false;
    }
  }

  const pending = status === "publishing";

  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="outline" disabled={pending} onClick={() => void run()}>
        {pending ? "Publishing…" : "Publish"}
      </Button>
      <p className="text-sm text-muted-foreground">
        {status === "idle" && `"${PAGE.name}" has unpublished changes.`}
        {status === "publishing" && `Publishing "${PAGE.name}"…`}
        {status === "published" && `"${PAGE.name}" is live.`}
        {status === "failed" && `Not published: ${reason}`}
      </p>
    </div>
  );
}

export { ToastCloseWithoutCancelling };
