"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const SECTIONS = [
  {
    value: "getting-started",
    title: "Getting started",
    body: "Install the CLI, point it at the registry and add your first component. The whole setup takes under five minutes.",
  },
  {
    value: "styles",
    title: "Choosing a style",
    body: "Pick one of the eight named styles in components.json. Every item is published for each, so the choice is reversible.",
  },
  {
    value: "updates",
    title: "Keeping items up to date",
    body: "Re-run the add command with the overwrite flag. Your local edits are shown as a diff before anything is replaced.",
  },
];

type CopyStatus = { value: string; text: string } | null;

// A copy-permalink tool sits beside each heading as its own target: it never
// toggles the section, and it reports the real copy result where it was pressed.
function HeaderToolsAccordion() {
  const [open, setOpen] = React.useState<string[]>(["getting-started"]);
  const [status, setStatus] = React.useState<CopyStatus>(null);
  const triggers = React.useRef<Record<string, HTMLButtonElement | null>>({});

  // A permalink opens its section and focuses the heading, on load and on
  // every hash change; an unknown hash leaves the set as it is.
  React.useEffect(() => {
    function reveal() {
      const value = window.location.hash.slice(1);
      if (!SECTIONS.some((section) => section.value === value)) return;
      setOpen([value]);
      triggers.current[value]?.focus();
    }
    reveal();
    window.addEventListener("hashchange", reveal);

    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  // Clear the confirmation after a moment so the next copy re-announces.
  React.useEffect(() => {
    if (status === null) return;
    const timer = setTimeout(() => setStatus(null), 2000);

    return () => clearTimeout(timer);
  }, [status]);

  async function copyLink(value: string) {
    const url = `${window.location.origin}${window.location.pathname}#${value}`;
    try {
      await navigator.clipboard.writeText(url);
      setStatus({ value, text: "Link copied" });
    } catch {
      setStatus({ value, text: "Couldn't copy the link" });
    }
  }

  // The note beside the tool collapses when empty, so it can't be the live
  // region itself; one visually hidden region announces the result instead.
  return (
    <>
      <Accordion value={open} onValueChange={setOpen}>
        {SECTIONS.map((section) => (
          <AccordionItem key={section.value} value={section.value}>
            <div className="flex items-center gap-2 *:first:flex-1">
              <AccordionTrigger
                ref={(node) => {
                  triggers.current[section.value] = node;
                }}
                className="items-center"
              >
                {section.title}
              </AccordionTrigger>
              <span
                aria-hidden
                className="text-xs text-muted-foreground empty:hidden"
              >
                {status?.value === section.value ? status.text : null}
              </span>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`Copy link to ${section.title}`}
                onClick={() => copyLink(section.value)}
              >
                <IconPlaceholder
                  lucide="LinkIcon"
                  hugeicons="Link01Icon"
                  phosphor="LinkIcon"
                  tabler="IconLink"
                  remixicon="RiLinkM"
                />
              </Button>
            </div>
            <AccordionContent>
              <div className="text-muted-foreground">{section.body}</div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <span role="status" className="sr-only">
        {status?.text}
      </span>
    </>
  );
}

export { HeaderToolsAccordion };
