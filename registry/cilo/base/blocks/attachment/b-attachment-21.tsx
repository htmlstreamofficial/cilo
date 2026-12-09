"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
  AttachmentTrigger,
} from "@/components/ui/attachment";
import { Button } from "@/components/ui/button";

const FILES = [
  { id: "deck", name: "pitch-deck.pdf", meta: "PDF · 8.2 MB" },
  { id: "model", name: "financial-model.xlsx", meta: "XLSX · 1.4 MB" },
  { id: "memo", name: "investment-memo.docx", meta: "DOCX · 240 KB" },
  { id: "cap", name: "cap-table.csv", meta: "CSV · 12 KB" },
];

// Each card is a pressed/unpressed toggle whose media tile turns into a check
// when chosen, and the count travels into the button that acts on them.
function SelectableAttachments() {
  const [selected, setSelected] = React.useState<Set<string>>(new Set());

  function toggle(id: string) {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);

      return next;
    });
  }

  return (
    <div className="flex max-w-md flex-col items-start gap-3">
      <div
        role="group"
        aria-label="Files to share"
        className="grid w-full gap-2"
      >
        {FILES.map((file) => {
          const pressed = selected.has(file.id);

          return (
            <Attachment key={file.id} size="sm" className="w-full">
              <AttachmentMedia>
                {pressed ? (
                  <IconPlaceholder
                    lucide="CheckIcon"
                    hugeicons="CheckIcon"
                    phosphor="CheckIcon"
                    tabler="IconCheck"
                    remixicon="RiCheckLine"
                  />
                ) : (
                  <IconPlaceholder
                    lucide="FileTextIcon"
                    hugeicons="File02Icon"
                    phosphor="FileTextIcon"
                    tabler="IconFileText"
                    remixicon="RiFileTextLine"
                  />
                )}
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{file.name}</AttachmentTitle>
                <AttachmentDescription>{file.meta}</AttachmentDescription>
              </AttachmentContent>
              <AttachmentTrigger
                aria-pressed={pressed}
                aria-label={file.name}
                onClick={() => toggle(file.id)}
              />
            </Attachment>
          );
        })}
      </div>
      <Button size="sm" disabled={selected.size === 0}>
        {selected.size === 0
          ? "Share files"
          : `Share ${selected.size} ${selected.size === 1 ? "file" : "files"}`}
      </Button>
    </div>
  );
}

export { SelectableAttachments };
