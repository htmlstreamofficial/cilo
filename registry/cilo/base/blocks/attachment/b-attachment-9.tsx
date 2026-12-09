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

type Phase = "uploading" | "done" | "removed";

type Upload = (
  onProgress: (percent: number) => void,
  signal: AbortSignal,
) => Promise<void>;

const simulateUpload: Upload = (onProgress, signal) =>
  new Promise((resolve) => {
    let percent = 0;
    const timer = setInterval(() => {
      percent = Math.min(100, percent + 10);
      onProgress(percent);
      if (percent === 100) {
        clearInterval(timer);
        resolve();
      }
    }, 200);
    signal.addEventListener("abort", () => {
      clearInterval(timer);
      resolve();
    });
  });

// Progress lives in the description and the title shimmers; the one action
// while uploading is cancel, which becomes remove once the file is done.
function UploadingAttachment({ upload = simulateUpload }: { upload?: Upload }) {
  const [phase, setPhase] = React.useState<Phase>("uploading");
  const [percent, setPercent] = React.useState(0);
  const [message, setMessage] = React.useState("");
  const controller = React.useRef<AbortController>(null);
  const actionRef = React.useRef<HTMLButtonElement>(null);
  const againRef = React.useRef<HTMLButtonElement>(null);
  const moveFocus = React.useRef(false);

  // A button the person just used disappears, so focus goes to its replacement.
  React.useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (phase === "removed" ? againRef : actionRef).current?.focus();
  }, [phase]);

  React.useEffect(() => {
    if (phase !== "uploading") return;
    const current = new AbortController();
    controller.current = current;
    upload(setPercent, current.signal).then(() => {
      if (current.signal.aborted) return;
      setPhase("done");
      setMessage("design-review.pdf uploaded.");
    });

    return () => current.abort();
  }, [phase, upload]);

  function remove(reason: string) {
    controller.current?.abort();
    moveFocus.current = true;
    setPhase("removed");
    setMessage(reason);
  }

  const uploading = phase === "uploading";

  return (
    <div className="flex flex-col items-start gap-3">
      {phase === "removed" ? (
        <Button
          ref={againRef}
          variant="outline"
          size="sm"
          onClick={() => {
            moveFocus.current = true;
            setPercent(0);
            setMessage("");
            setPhase("uploading");
          }}
        >
          Upload again
        </Button>
      ) : (
        <Attachment state={phase} aria-busy={uploading}>
          <AttachmentMedia>
            <IconPlaceholder
              lucide="FileTextIcon"
              hugeicons="File02Icon"
              phosphor="FileTextIcon"
              tabler="IconFileText"
              remixicon="RiFileTextLine"
            />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>design-review.pdf</AttachmentTitle>
            <AttachmentDescription>
              {uploading ? `Uploading · ${percent}% of 2.4 MB` : "PDF · 2.4 MB"}
            </AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            {uploading ? (
              <AttachmentAction
                ref={actionRef}
                aria-label="Cancel uploading design-review.pdf"
                onClick={() => remove("Upload stopped.")}
              >
                <IconPlaceholder
                  lucide="XIcon"
                  hugeicons="Cancel01Icon"
                  phosphor="XIcon"
                  tabler="IconX"
                  remixicon="RiCloseLine"
                />
              </AttachmentAction>
            ) : (
              <AttachmentAction
                ref={actionRef}
                aria-label="Remove design-review.pdf"
                onClick={() => remove("design-review.pdf removed.")}
              >
                <IconPlaceholder
                  lucide="Trash2Icon"
                  hugeicons="Delete02Icon"
                  phosphor="TrashIcon"
                  tabler="IconTrash"
                  remixicon="RiDeleteBinLine"
                />
              </AttachmentAction>
            )}
          </AttachmentActions>
        </Attachment>
      )}
      <span role="status" className="text-sm text-muted-foreground">
        {message}
      </span>
    </div>
  );
}

export { UploadingAttachment };
