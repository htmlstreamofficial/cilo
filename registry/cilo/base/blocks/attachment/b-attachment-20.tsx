"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  AttachmentActions,
  AttachmentContent,
} from "@/components/ui/attachment";
import {
  FileUpload,
  FileUploadItem,
  FileUploadItemDescription,
  FileUploadItemName,
  FileUploadItemPreview,
  FileUploadItemRemove,
  FileUploadList,
  FileUploadTrigger,
  formatBytes,
  useFileUpload,
  type FileUploadEntry,
} from "@/components/ui/cilo/file-upload/file-upload";
import { FieldLegend, FieldSet } from "@/components/ui/field";

const LIMIT = 3;

// Add turns natively disabled once the field is full; the focus it held goes to the first new Remove.
function useHandOff(addRef: React.RefObject<HTMLButtonElement | null>) {
  return React.useCallback(
    (node: HTMLButtonElement | null) => {
      const held = addRef.current;
      if (node && held?.disabled && node.ownerDocument.activeElement === held)
        node.focus();
    },
    [addRef],
  );
}

function Row({ handOff }: { handOff: React.RefCallback<HTMLButtonElement> }) {
  return (
    <>
      <FileUploadItemPreview />
      <AttachmentContent>
        <FileUploadItemName />
        <FileUploadItemDescription />
      </AttachmentContent>
      <AttachmentActions>
        <FileUploadItemRemove ref={handOff} />
      </AttachmentActions>
    </>
  );
}

// Add file and the count against the limit, which describes it and names files past it.
function AddFile({ skipped }: { skipped: string[] }) {
  const { counts, keptBytes } = useFileUpload();
  const ref = React.useRef<HTMLButtonElement>(null);
  const handOff = useHandOff(ref);
  const summaryId = React.useId();
  const full = counts.kept >= LIMIT;
  const size = keptBytes ? ` · ${formatBytes(keptBytes)}` : "";
  const summary = full
    ? `Limit of ${LIMIT} files reached${size}`
    : `${counts.kept} of ${LIMIT} files${size}`;

  return (
    <>
      <FileUploadList>
        {(entry) => (
          <FileUploadItem entry={entry} size="sm">
            <Row handOff={handOff} />
          </FileUploadItem>
        )}
      </FileUploadList>
      <div className="flex items-center gap-3">
        <FileUploadTrigger
          ref={ref}
          size="sm"
          disabled={full}
          aria-describedby={summaryId}
        >
          <IconPlaceholder
            lucide="PlusIcon"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            tabler="IconPlus"
            remixicon="RiAddLine"
            data-icon="inline-start"
          />
          Add file
        </FileUploadTrigger>
        <span id={summaryId} className="text-xs text-muted-foreground">
          {skipped.length > 0
            ? `${summary} · ${skipped.join(", ")} not added`
            : summary}
        </span>
      </div>
    </>
  );
}

// A form field of attachments: a fieldset names the group and the count stops at the limit;
// files past it are named as not added instead of kept as rows.
function AttachmentField() {
  const [files, setFiles] = React.useState<FileUploadEntry[]>([]);
  const [skipped, setSkipped] = React.useState<string[]>([]);
  const legendId = React.useId();

  return (
    <form className="max-w-md" onSubmit={(event) => event.preventDefault()}>
      <FieldSet className="min-w-0">
        <FieldLegend id={legendId} variant="label">
          Attachments
        </FieldLegend>
        <FileUpload
          name="attachments"
          multiple
          maxFiles={LIMIT}
          aria-labelledby={legendId}
          value={files}
          onValueChange={(next) => {
            setFiles(next.filter((entry) => entry.error?.reason !== "count"));
            setSkipped([]);
          }}
          onReject={(rejections) =>
            setSkipped(rejections.map((rejection) => rejection.file.name))
          }
        >
          <AddFile skipped={skipped} />
        </FileUpload>
      </FieldSet>
    </form>
  );
}

export { AttachmentField };
