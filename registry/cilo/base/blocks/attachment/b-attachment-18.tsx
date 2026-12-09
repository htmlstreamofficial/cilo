"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import {
  FileUpload,
  FileUploadItem,
  FileUploadItemDescription,
  FileUploadItemName,
  FileUploadItemPreview,
  FileUploadItemRemove,
  FileUploadItemReplace,
  FileUploadList,
  FileUploadTrigger,
  useFileUpload,
  type FileUploadLabelsInput,
  type FileUploadRejection,
} from "@/components/ui/cilo/file-upload/file-upload";

const MAX_BYTES = 25 * 1024 * 1024;

// The slot's hint from the limits, and the words for files past the one the slot holds.
const SLOT_LABELS: FileUploadLabelsInput = {
  list: "Attached file",
  hint: ({ maxSize }) => `or browse · up to ${maxSize}`,
  refusal: { count: () => "Only one file is used" },
};

// The empty slot: an idle Attachment that takes dropped files and opens the picker.
function Slot() {
  const { entries, labels, limits, addFiles } = useFileUpload();
  const [over, setOver] = React.useState(false);
  const hintId = React.useId();
  if (entries.length > 0) return null;

  return (
    <Attachment
      state="idle"
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return;
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={(event) => {
        if (event.currentTarget.contains(event.relatedTarget as Node)) return;
        setOver(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        addFiles(event.dataTransfer.files);
      }}
    >
      <AttachmentMedia>
        <IconPlaceholder
          lucide="CloudUploadIcon"
          hugeicons="CloudUploadIcon"
          phosphor="CloudArrowUpIcon"
          tabler="IconCloudUpload"
          remixicon="RiUploadCloud2Line"
        />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>
          {over ? "Drop to attach" : "Drop a file here"}
        </AttachmentTitle>
        <AttachmentDescription id={hintId}>
          {labels.hint(limits)}
        </AttachmentDescription>
      </AttachmentContent>
      <FileUploadTrigger
        aria-describedby={hintId}
        render={<AttachmentTrigger />}
      >
        <span className="sr-only">Choose a file to attach</span>
      </FileUploadTrigger>
    </Attachment>
  );
}

// The file takes the slot's place with its Trigger, so a focus left on the page goes to Remove.
function holdFocus(node: HTMLElement | null) {
  if (node && node.ownerDocument.activeElement === node.ownerDocument.body)
    node.focus();
}

// Files refused beside the slot's row, one sentence per reason with the reason first; a file the
// row holds is said by the row.
function LeftOut({ rejections }: { rejections: FileUploadRejection[] }) {
  const { entries } = useFileUpload();
  const byReason = new Map<string, string[]>();
  for (const { file, message } of rejections) {
    if (entries.some((entry) => entry.file === file)) continue;
    byReason.set(message, [...(byReason.get(message) ?? []), file.name]);
  }

  return [...byReason].map(([message, names]) => (
    <p key={message} className="text-sm text-muted-foreground">
      {message}; {names.join(", ")} {names.length === 1 ? "was" : "were"} not
      attached.
    </p>
  ));
}

// The idle card is the empty slot: a drop target and a trigger for the picker; a file within
// the stated 25 MB takes its place, a larger one stays with its reason, the rest are named.
function DropZoneAttachment() {
  const [leftOut, setLeftOut] = React.useState<FileUploadRejection[]>([]);

  // The slot takes an add only while empty, so an add's refusals are the note in whichever order the
  // two calls come; any other change, a Remove or a Replace, takes the note away.
  return (
    <FileUpload
      maxSize={MAX_BYTES}
      labels={SLOT_LABELS}
      onValueChange={(_, { reason }) => {
        if (reason !== "add") setLeftOut([]);
      }}
      onReject={setLeftOut}
      className="items-start"
    >
      <Slot />
      <FileUploadList>
        {(entry) => (
          <FileUploadItem entry={entry} className="w-auto">
            <FileUploadItemPreview />
            <AttachmentContent>
              <FileUploadItemName />
              <FileUploadItemDescription />
            </AttachmentContent>
            <AttachmentActions>
              <FileUploadItemReplace />
              <FileUploadItemRemove ref={holdFocus} />
            </AttachmentActions>
          </FileUploadItem>
        )}
      </FileUploadList>
      <LeftOut rejections={leftOut} />
    </FileUpload>
  );
}

export { DropZoneAttachment };
