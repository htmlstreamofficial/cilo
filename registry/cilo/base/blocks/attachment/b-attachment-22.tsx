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
import { FieldDescription, FieldLegend, FieldSet } from "@/components/ui/field";

type Folder = {
  name?: string;
  files: number;
  subfolders: number;
  bytes: number;
};

function formatSize(bytes: number) {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Each file's webkitRelativePath ("root/sub/name") gives the folder's name and
// every directory under it; browsers that pick loose files leave it empty.
function readFolder(files: File[]): Folder {
  const paths = files.map((file) => file.webkitRelativePath.split("/"));
  const directories = new Set<string>();
  for (const parts of paths) {
    for (let depth = 2; depth < parts.length; depth++)
      directories.add(parts.slice(1, depth).join("/"));
  }

  return {
    name: paths[0]![1] ? paths[0]![0] : undefined,
    files: files.length,
    subfolders: directories.size,
    bytes: files.reduce((sum, file) => sum + file.size, 0),
  };
}

function summary({ files, subfolders, bytes }: Folder) {
  const inside = subfolders
    ? ` in ${subfolders} ${subfolders === 1 ? "subfolder" : "subfolders"}`
    : "";

  return `${files} ${files === 1 ? "file" : "files"}${inside} · ${formatSize(bytes)}`;
}

// A whole folder is chosen at once and summed up with its structure; the input
// keeps the files for a surrounding form, and Remove clears it.
function FolderAttachment() {
  const [folder, setFolder] = React.useState<Folder>();
  const [message, setMessage] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const chooseRef = React.useRef<HTMLButtonElement>(null);
  const hintId = React.useId();

  function choose(list: FileList | null) {
    const files = Array.from(list ?? []);
    if (files.length === 0) {
      setFolder(undefined);
      setMessage("No folder selected.");
      return;
    }

    const next = readFolder(files);
    setFolder(next);
    const count = `${next.files} ${next.files === 1 ? "file" : "files"} selected.`;
    setMessage(next.name ? `${next.name}: ${count}` : count);
  }

  // The card unmounts, so focus goes back to the chooser.
  function remove() {
    if (inputRef.current) inputRef.current.value = "";
    setFolder(undefined);
    setMessage("Folder removed.");
    chooseRef.current?.focus();
  }

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Bid documents</FieldLegend>
      <FieldDescription id={hintId}>
        Choose the project folder; subfolders are kept.
      </FieldDescription>
      {folder && (
        <Attachment className="w-full">
          <AttachmentMedia>
            <IconPlaceholder
              lucide="FolderIcon"
              hugeicons="Folder01Icon"
              phosphor="FolderIcon"
              tabler="IconFolder"
              remixicon="RiFolderLine"
            />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>{folder.name ?? "Selected files"}</AttachmentTitle>
            <AttachmentDescription>{summary(folder)}</AttachmentDescription>
          </AttachmentContent>
          <AttachmentActions>
            <AttachmentAction
              type="button"
              aria-label={
                folder.name
                  ? `Remove folder ${folder.name}`
                  : "Remove selected files"
              }
              onClick={remove}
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
      {/* React types no webkitdirectory prop, so the attribute goes in a spread;
          it renders on the server too, before hydration. */}
      <input
        ref={inputRef}
        type="file"
        multiple
        name="documents"
        className="sr-only"
        tabIndex={-1}
        aria-label="Choose a folder"
        {...{ webkitdirectory: "" }}
        onChange={(event) => choose(event.target.files)}
      />
      <div className="flex flex-col items-start gap-2">
        <Button
          ref={chooseRef}
          type="button"
          variant="outline"
          size="sm"
          aria-describedby={hintId}
          onClick={() => inputRef.current?.click()}
        >
          {folder ? "Choose another folder" : "Choose folder"}
        </Button>
        <p role="status" className="text-xs text-muted-foreground">
          {message}
        </p>
      </div>
    </FieldSet>
  );
}

export { FolderAttachment };
