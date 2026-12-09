"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

// The panel's own Add is the way forward, so the empty state is one short row
// that points at it; the icon moves above the text when the panel is narrow.
function CompactPanelEmpty() {
  const id = React.useId();
  const [files, setFiles] = React.useState<string[]>([]);

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="@container flex w-full max-w-sm flex-col gap-2 rounded-lg border p-3"
    >
      <div className="flex items-center justify-between gap-2">
        <h3 id={`${id}-title`} className="text-sm font-medium">
          Attachments
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            setFiles((list) => [
              ...list,
              `site-photo-${String(list.length + 1).padStart(2, "0")}.jpg`,
            ])
          }
        >
          <IconPlaceholder
            lucide="PlusIcon"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            tabler="IconPlus"
            remixicon="RiAddLine"
            data-icon="inline-start"
          />
          Add <span className="sr-only">attachment</span>
        </Button>
      </div>
      {files.length ? (
        <ul
          aria-label={`Attachments, ${files.length}`}
          className="flex flex-col divide-y text-sm"
        >
          {files.map((file) => (
            <li key={file} className="py-2">
              {file}
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="border border-dashed">
          <EmptyHeader className="@xs:max-w-none @xs:flex-row @xs:items-start @xs:text-start">
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="PaperclipIcon"
                hugeicons="Attachment01Icon"
                phosphor="PaperclipIcon"
                tabler="IconPaperclip"
                remixicon="RiAttachmentLine"
              />
            </EmptyMedia>
            <div>
              <EmptyTitle>No files attached</EmptyTitle>
              <EmptyDescription>
                Use Add to attach a drawing or photo to this task.
              </EmptyDescription>
            </div>
          </EmptyHeader>
        </Empty>
      )}
    </section>
  );
}

export { CompactPanelEmpty };
