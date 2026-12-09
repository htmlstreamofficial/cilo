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

type FileEntry = {
  id: string;
  name: string;
  meta: string;
};

const INITIAL: FileEntry[] = [
  { id: "spec", name: "product-spec.pdf", meta: "PDF · 1.2 MB" },
  { id: "sheet", name: "budget-2026.xlsx", meta: "XLSX · 320 KB" },
  { id: "notes", name: "kickoff-notes.md", meta: "MD · 6 KB" },
];

// Removing keeps the person in the list: focus lands on the next remove button (the previous
// at the end, Reset once empty), Reset hands it to the first, and a live region says what left.
function RemovableAttachments() {
  const [files, setFiles] = React.useState(INITIAL);
  const [message, setMessage] = React.useState("");
  const buttons = React.useRef(new Map<string, HTMLButtonElement>());
  const resetRef = React.useRef<HTMLButtonElement>(null);
  const land = React.useRef(false);

  // Reset leaves once the list is whole again, so the focus it dropped to the page goes on to
  // the first remove button; focus held elsewhere stays, and the first paint moves nothing.
  React.useLayoutEffect(() => {
    if (!land.current) return;
    land.current = false;
    const active = document.activeElement;
    if (!active || active === document.body)
      buttons.current.get(files[0]!.id)?.focus({ preventScroll: true });
  });

  function remove(id: string) {
    const index = files.findIndex((file) => file.id === id);
    const remaining = files.filter((file) => file.id !== id);
    const next = remaining[index] ?? remaining[index - 1];
    setFiles(remaining);
    setMessage(`${files[index]!.name} removed.`);
    if (next) buttons.current.get(next.id)?.focus();
    else resetRef.current?.focus();
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <ul role="list" className="flex list-none flex-col gap-2 p-0">
        {files.map((file) => (
          <li key={file.id}>
            <Attachment>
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
                <AttachmentTitle>{file.name}</AttachmentTitle>
                <AttachmentDescription>{file.meta}</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  ref={(node) => {
                    if (node) buttons.current.set(file.id, node);
                    else buttons.current.delete(file.id);
                  }}
                  aria-label={`Remove ${file.name}`}
                  onClick={() => remove(file.id)}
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
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-3">
        <span role="status" className="text-sm text-muted-foreground">
          {message ||
            `${files.length} ${files.length === 1 ? "attachment" : "attachments"}`}
        </span>
        {files.length < INITIAL.length && (
          <Button
            ref={resetRef}
            variant="outline"
            size="sm"
            onClick={() => {
              land.current = true;
              setFiles(INITIAL);
              setMessage("");
            }}
          >
            Reset
          </Button>
        )}
      </div>
    </div>
  );
}

export { RemovableAttachments };
