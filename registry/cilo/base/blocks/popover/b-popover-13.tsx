"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const NOTES = [
  {
    title: "Saved views",
    text: "Keep a set of filters and reopen it from the sidebar.",
  },
  { title: "Bulk edit", text: "Change the owner of many tasks at once." },
  { title: "Faster search", text: "Results appear as you type." },
  {
    title: "Due-date reminders",
    text: "Get an email the morning a task is due.",
  },
  { title: "Archived projects", text: "Hide finished projects from the list." },
  { title: "CSV import", text: "Bring tasks in from a spreadsheet." },
  { title: "Keyboard help", text: "Press ? to see every shortcut." },
];

// The notes scroll on their own, inside the space the viewport leaves, so the
// header's Close and the footer link stay in reach; the region takes focus to scroll.
function ScrollingPopover() {
  const [open, setOpen] = React.useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        <IconPlaceholder
          lucide="SparklesIcon"
          hugeicons="SparklesIcon"
          phosphor="SparkleIcon"
          tabler="IconSparkles"
          remixicon="RiSparkling2Line"
          data-icon="inline-start"
        />
        What&apos;s new
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="flex max-h-(--available-height) w-80 flex-col"
      >
        <div className="flex items-start gap-2">
          <PopoverHeader className="flex-1">
            <PopoverTitle>What&apos;s new</PopoverTitle>
            <PopoverDescription>
              Version 4.2 · October 10, 2026
            </PopoverDescription>
          </PopoverHeader>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            <IconPlaceholder
              lucide="XIcon"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              tabler="IconX"
              remixicon="RiCloseLine"
            />
          </Button>
        </div>
        <section
          tabIndex={0}
          aria-label="Release notes"
          className="max-h-48 min-h-0 overflow-y-auto rounded-md border p-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ul className="flex flex-col gap-3 text-sm">
            {NOTES.map((note) => (
              <li key={note.title}>
                <span className="font-medium">{note.title}.</span>{" "}
                <span className="text-muted-foreground">{note.text}</span>
              </li>
            ))}
          </ul>
        </section>
        <a
          href="#release-notes"
          className={buttonVariants({ variant: "link", size: "sm" })}
        >
          All release notes
        </a>
      </PopoverContent>
    </Popover>
  );
}

export { ScrollingPopover };
