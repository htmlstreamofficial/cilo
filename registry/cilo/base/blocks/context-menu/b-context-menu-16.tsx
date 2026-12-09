"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Doc = {
  id: string;
  name: string;
};

const FILES: Doc[] = [
  { id: "plan", name: "site-plan.pdf" },
  { id: "survey", name: "survey.dwg" },
  { id: "notes", name: "notes.txt" },
];

function copyName(name: string) {
  const dot = name.lastIndexOf(".");

  return dot > 0
    ? `${name.slice(0, dot)} copy${name.slice(dot)}`
    : `${name} copy`;
}

// Rename… hands the file it was opened on to a dialog; whichever way the
// dialog closes, focus returns to that file's row.
function RenameDialogContextMenu() {
  const id = React.useId();
  const [files, setFiles] = React.useState(FILES);
  const [targetId, setTargetId] = React.useState(FILES[0]!.id);
  const [open, setOpen] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [status, setStatus] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const renameRefs = React.useRef(new Map<string, HTMLButtonElement>());

  const target = files.find((file) => file.id === targetId);

  function startRename(file: Doc) {
    setTargetId(file.id);
    setDraft(file.name);
    setOpen(true);
  }

  function duplicate(file: Doc) {
    setFiles((current) => {
      const index = current.findIndex((other) => other.id === file.id);
      const next = [...current];
      next.splice(index + 1, 0, {
        id: `${file.id}-${current.length}`,
        name: copyName(file.name),
      });

      return next;
    });
    setStatus(`Duplicated ${file.name}.`);
  }

  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = draft.trim();
    if (!name || !target) return;
    setFiles((current) =>
      current.map((file) => (file.id === target.id ? { ...file, name } : file)),
    );
    setStatus(`Renamed ${target.name} to ${name}.`);
    setOpen(false);
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <ul className="flex flex-col gap-2">
        {files.map((file) => (
          <li key={file.id}>
            <ContextMenu>
              <ContextMenuTrigger className="flex h-10 items-center rounded-xl border text-sm">
                <div className="flex flex-1 items-center gap-2 ps-3 pe-1.5">
                  <span className="flex-1 truncate">{file.name}</span>
                  <Button
                    ref={(node: HTMLButtonElement | null) => {
                      if (node) renameRefs.current.set(file.id, node);
                      else renameRefs.current.delete(file.id);
                    }}
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Rename ${file.name}`}
                    onClick={() => startRename(file)}
                  >
                    <IconPlaceholder
                      lucide="PencilIcon"
                      hugeicons="EditIcon"
                      phosphor="PencilIcon"
                      tabler="IconPencil"
                      remixicon="RiPencilLine"
                    />
                  </Button>
                </div>
              </ContextMenuTrigger>
              {/* The dialog takes focus, so the closing menu must not pull it back. */}
              <ContextMenuContent finalFocus={false}>
                <ContextMenuGroup>
                  <ContextMenuLabel>{file.name}</ContextMenuLabel>
                  <ContextMenuItem onClick={() => startRename(file)}>
                    Rename…
                  </ContextMenuItem>
                  <ContextMenuItem onClick={() => duplicate(file)}>
                    Duplicate
                  </ContextMenuItem>
                </ContextMenuGroup>
              </ContextMenuContent>
            </ContextMenu>
          </li>
        ))}
      </ul>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          className="sm:max-w-sm"
          initialFocus={inputRef}
          finalFocus={() => renameRefs.current.get(targetId) ?? true}
        >
          <form onSubmit={save} className="contents">
            <DialogHeader>
              <DialogTitle>Rename {target?.name}</DialogTitle>
              <DialogDescription>
                Only the name changes; the file stays where it is.
              </DialogDescription>
            </DialogHeader>
            <Field>
              <Label htmlFor={`${id}-name`}>Name</Label>
              <Input
                ref={inputRef}
                id={`${id}-name`}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onFocus={(event) => event.currentTarget.select()}
              />
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>
                Cancel
              </DialogClose>
              <Button type="submit" disabled={!draft.trim()}>
                Save
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export { RenameDialogContextMenu };
