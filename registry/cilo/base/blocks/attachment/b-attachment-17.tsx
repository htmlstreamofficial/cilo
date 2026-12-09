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

function simulateProcessing() {
  return new Promise<void>((resolve) => setTimeout(resolve, 2500));
}

// Uploaded is not ready: while the server transcribes, the title shimmers,
// the description names the pending step and the transcript action waits.
function ProcessingAttachment({
  process = simulateProcessing,
}: {
  process?: () => Promise<void>;
}) {
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    process().then(() => {
      if (active) setReady(true);
    });

    return () => {
      active = false;
    };
  }, [process]);

  return (
    <Attachment state={ready ? "done" : "processing"} aria-busy={!ready}>
      <AttachmentMedia>
        <IconPlaceholder
          lucide="FileAudioIcon"
          hugeicons="FileAudioIcon"
          phosphor="FileAudioIcon"
          tabler="IconFileMusic"
          remixicon="RiFileMusicLine"
        />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>customer-call.m4a</AttachmentTitle>
        <AttachmentDescription role="status">
          {ready ? "Transcript ready · 03:12" : "Transcribing · 03:12"}
        </AttachmentDescription>
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Download transcript" disabled={!ready}>
          <IconPlaceholder
            lucide="FileTextIcon"
            hugeicons="File02Icon"
            phosphor="FileTextIcon"
            tabler="IconFileText"
            remixicon="RiFileTextLine"
          />
        </AttachmentAction>
      </AttachmentActions>
    </Attachment>
  );
}

export { ProcessingAttachment };
