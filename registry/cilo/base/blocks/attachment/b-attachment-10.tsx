"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";

// The state union the stock Attachment accepts; stock exports no named type.
type AttachmentState = NonNullable<
  React.ComponentProps<typeof Attachment>["state"]
>;

function simulateRetry() {
  return new Promise<void>((resolve) => setTimeout(resolve, 1200));
}

const DESCRIPTIONS: Record<AttachmentState, string> = {
  idle: "Waiting to upload",
  uploading: "Retrying upload",
  processing: "Processing",
  error: "Upload failed · network error",
  done: "MP4 · 18.6 MB",
};

// A failed upload keeps the file in place with the reason where the size
// would be; retry keeps the name, a second failure returns here, remove clears.
function FailedAttachment({
  retry = simulateRetry,
}: {
  retry?: () => Promise<void>;
}) {
  const [state, setState] = React.useState<AttachmentState | "removed">(
    "error",
  );
  const [message, setMessage] = React.useState("");
  const removeRef = React.useRef<HTMLButtonElement>(null);
  const resetRef = React.useRef<HTMLButtonElement>(null);
  const retryRef = React.useRef<HTMLButtonElement>(null);
  const moveFocus = React.useRef(false);
  const attempt = React.useRef(0);

  // A button the person just used disappears, so focus goes to its replacement.
  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (state === "removed" ? resetRef : retryRef).current?.focus();
  }, [state]);

  async function handleRetry() {
    const current = ++attempt.current;
    setState("uploading");
    setMessage("Retrying upload.");
    removeRef.current?.focus();
    // Only the latest attempt may settle the row; remove and reset retire it.
    try {
      await retry();
      if (current !== attempt.current) return;
      setState("done");
      setMessage("onboarding-walkthrough.mp4 uploaded.");
    } catch {
      if (current !== attempt.current) return;
      setState("error");
      setMessage("onboarding-walkthrough.mp4 failed again.");
    }
  }

  return (
    <div className="flex flex-col items-start gap-3">
      {state === "removed" ? (
        <Button
          ref={resetRef}
          variant="outline"
          size="sm"
          onClick={() => {
            moveFocus.current = true;
            attempt.current += 1;
            setMessage("");
            setState("error");
          }}
        >
          Reset
        </Button>
      ) : (
        <Attachment state={state}>
          <AttachmentMedia>
            {state === "error" ? (
              <IconPlaceholder
                lucide="CircleAlertIcon"
                hugeicons="AlertCircleIcon"
                phosphor="WarningCircleIcon"
                tabler="IconAlertCircle"
                remixicon="RiErrorWarningLine"
              />
            ) : (
              <IconPlaceholder
                lucide="FileVideoIcon"
                hugeicons="FileVideoIcon"
                phosphor="FileVideoIcon"
                tabler="IconVideo"
                remixicon="RiFileVideoLine"
              />
            )}
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>onboarding-walkthrough.mp4</AttachmentTitle>
            <AttachmentDescription>{DESCRIPTIONS[state]}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            {state === "error" && (
              <AttachmentAction
                ref={retryRef}
                aria-label="Retry uploading onboarding-walkthrough.mp4"
                onClick={handleRetry}
              >
                <IconPlaceholder
                  lucide="RefreshCwIcon"
                  hugeicons="RefreshIcon"
                  phosphor="ArrowsClockwiseIcon"
                  tabler="IconRefresh"
                  remixicon="RiRefreshLine"
                />
              </AttachmentAction>
            )}
            <AttachmentAction
              ref={removeRef}
              aria-label="Remove onboarding-walkthrough.mp4"
              onClick={() => {
                attempt.current += 1;
                moveFocus.current = true;
                setState("removed");
                setMessage("Attachment removed.");
              }}
            >
              <IconPlaceholder
                lucide="XIcon"
                hugeicons="Cancel01Icon"
                phosphor="XIcon"
                tabler="IconX"
                remixicon="RiCloseLine"
              />
            </AttachmentAction>
          </AttachmentActions>
        </Attachment>
      )}
      <span role="status" className="text-sm text-muted-foreground">
        {message}
      </span>
    </div>
  );
}

export { FailedAttachment };
