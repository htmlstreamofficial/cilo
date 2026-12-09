"use client";

import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const CHAPTERS = [
  {
    value: "install",
    title: "1. Installation",
    body: "Add the registry to components.json and install the first item with the CLI.",
  },
  {
    value: "theme",
    title: "2. Theming",
    body: "Install a palette item to replace the base colors, or keep the defaults and only pick a style.",
  },
  {
    value: "icons",
    title: "3. Icons",
    body: "Every icon resolves to the library set in components.json at install time; nothing is hardcoded.",
  },
  {
    value: "deploy",
    title: "4. Deploying",
    body: "Installed source is plain files in your project. Build and deploy the way you already do.",
  },
];

// Bulk actions drive the controlled value; a spent action is disabled until the
// other one changes what is open.
function ExpandAllAccordion() {
  const [open, setOpen] = React.useState<string[]>(["install"]);
  const all = CHAPTERS.map((chapter) => chapter.value);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-muted-foreground">
          {open.length} of {CHAPTERS.length}{" "}
          {CHAPTERS.length === 1 ? "section" : "sections"} open
        </span>
        <div role="group" aria-label="All sections" className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={open.length === all.length}
            onClick={() => setOpen(all)}
          >
            Expand all
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={open.length === 0}
            onClick={() => setOpen([])}
          >
            Collapse all
          </Button>
        </div>
      </div>
      <Accordion multiple value={open} onValueChange={setOpen}>
        {CHAPTERS.map((chapter) => (
          <AccordionItem key={chapter.value} value={chapter.value}>
            <AccordionTrigger>{chapter.title}</AccordionTrigger>
            <AccordionContent>
              <div className="text-muted-foreground">{chapter.body}</div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export { ExpandAllAccordion };
