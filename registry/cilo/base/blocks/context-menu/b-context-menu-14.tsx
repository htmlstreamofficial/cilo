"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Doc = {
  id: string;
  name: string;
  locked?: boolean;
};

const FILES: Doc[] = [
  { id: "plan", name: "site-plan.pdf" },
  { id: "survey", name: "survey.dwg" },
  { id: "permit", name: "permit.pdf", locked: true },
  { id: "notes", name: "notes.txt" },
  { id: "schedule", name: "schedule.xlsx" },
];

type Command = {
  label: string;
  disabled: boolean;
  destructive?: boolean;
  run: () => void;
};

// A bulk command names how many files it touches, and locked ones are
// counted out rather than silently skipped.
function partLabel(verb: string, eligible: number, total: number) {
  if (eligible === total)
    return `${verb} ${total} ${total === 1 ? "file" : "files"}`;

  return `${verb} ${eligible} of ${total} (${total - eligible} locked)`;
}

// Right-clicking a selected file acts on the whole selection; any other file
// becomes the only selection first, so the menu never acts on unseen rows.
function SelectionContextMenu() {
  const [files, setFiles] = React.useState(FILES);
  const [selected, setSelected] = React.useState(
    () => new Set(["plan", "survey", "permit"]),
  );
  const [status, setStatus] = React.useState("");

  function toggle(id: string, checked: boolean) {
    setSelected((current) => {
      const next = new Set(current);
      if (checked) next.add(id);
      else next.delete(id);

      return next;
    });
  }

  function commandsFor(targets: Doc[]): Command[] {
    const eligible = targets.filter((file) => !file.locked);
    const total = targets.length;
    const ids = new Set(eligible.map((file) => file.id));

    return [
      {
        label: "Open",
        disabled: total !== 1,
        run: () => setStatus(`Opened ${targets[0]?.name}.`),
      },
      {
        label: total === 1 ? "Download" : `Download ${total} files`,
        disabled: total === 0,
        run: () =>
          setStatus(`Downloading ${total} ${total === 1 ? "file" : "files"}.`),
      },
      {
        label: `${partLabel("Move", eligible.length, total)}…`,
        disabled: eligible.length === 0,
        run: () =>
          setStatus(
            `Moved ${eligible.length} ${eligible.length === 1 ? "file" : "files"} to Archive.`,
          ),
      },
      {
        label: partLabel("Delete", eligible.length, total),
        disabled: eligible.length === 0,
        destructive: true,
        run: () => {
          setFiles((current) => current.filter((file) => !ids.has(file.id)));
          setSelected((current) => {
            const next = new Set(current);
            ids.forEach((id) => next.delete(id));

            return next;
          });
          setStatus(
            `Deleted ${eligible.length} ${eligible.length === 1 ? "file" : "files"}.`,
          );
        },
      },
    ];
  }

  const selection = files.filter((file) => selected.has(file.id));
  const selectionCommands = commandsFor(selection);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {selection.length === 0
            ? "No files selected"
            : `${selection.length} ${selection.length === 1 ? "file" : "files"} selected`}
        </p>
        {/* The same commands as the right-click menu, for keyboard and touch. */}
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="outline" size="sm" />}
            disabled={selection.length === 0}
          >
            Actions
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuLabel>{`${selection.length} ${selection.length === 1 ? "file" : "files"} selected`}</DropdownMenuLabel>
              {selectionCommands
                .filter((command) => !command.destructive)
                .map((command) => (
                  <DropdownMenuItem
                    key={command.label}
                    disabled={command.disabled}
                    onClick={command.run}
                  >
                    {command.label}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {selectionCommands
                .filter((command) => command.destructive)
                .map((command) => (
                  <DropdownMenuItem
                    key={command.label}
                    variant="destructive"
                    disabled={command.disabled}
                    onClick={command.run}
                  >
                    {command.label}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <ul className="flex flex-col gap-1">
        {files.map((file) => {
          const isSelected = selected.has(file.id);
          const targets = isSelected ? selection : [file];
          const commands = commandsFor(targets);

          return (
            <li key={file.id}>
              <ContextMenu
                onOpenChange={(open) => {
                  if (open && !isSelected) setSelected(new Set([file.id]));
                }}
              >
                <ContextMenuTrigger className="flex h-10 items-center rounded-xl border text-sm">
                  <div
                    data-selected={isSelected || undefined}
                    className="flex h-full flex-1 items-center gap-3 rounded-lg px-3 data-selected:bg-muted"
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={(checked) => toggle(file.id, checked)}
                      aria-label={`Select ${file.name}`}
                    />
                    <span className="flex-1">{file.name}</span>
                    {file.locked && (
                      <span className="text-muted-foreground">Locked</span>
                    )}
                  </div>
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuGroup>
                    <ContextMenuLabel>
                      {targets.length === 1
                        ? file.name
                        : `${targets.length} ${targets.length === 1 ? "file" : "files"} selected`}
                    </ContextMenuLabel>
                    {commands
                      .filter((command) => !command.destructive)
                      .map((command) => (
                        <ContextMenuItem
                          key={command.label}
                          disabled={command.disabled}
                          onClick={command.run}
                        >
                          {command.label}
                        </ContextMenuItem>
                      ))}
                  </ContextMenuGroup>
                  <ContextMenuSeparator />
                  <ContextMenuGroup>
                    {commands
                      .filter((command) => command.destructive)
                      .map((command) => (
                        <ContextMenuItem
                          key={command.label}
                          variant="destructive"
                          disabled={command.disabled}
                          onClick={command.run}
                        >
                          {command.label}
                        </ContextMenuItem>
                      ))}
                  </ContextMenuGroup>
                </ContextMenuContent>
              </ContextMenu>
            </li>
          );
        })}
      </ul>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { SelectionContextMenu };
