"use client";

import * as React from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const STEPS = [
  {
    value: "region",
    title: "Region",
    body: "Data stays in the region you pick here. It can be changed later, but existing backups are not moved.",
  },
  {
    value: "team",
    title: "Team size",
    body: "Seats are billed per active member. Invited members who never sign in are free.",
  },
  {
    value: "billing",
    title: "Billing contact",
    body: "Invoices and renewal notices go to this address. It does not need to be a member of the workspace.",
  },
];

// One section must stay visible while configuring, so an attempt to close the
// last open one is ignored; the rule describes every heading, not just the page.
function RequiredOpenAccordion() {
  const [open, setOpen] = React.useState<string[]>(["region"]);
  const noteId = React.useId();

  return (
    <div className="flex flex-col gap-3">
      <Accordion
        value={open}
        onValueChange={(next) => {
          if (next.length > 0) setOpen(next);
        }}
      >
        {STEPS.map((step) => (
          <AccordionItem key={step.value} value={step.value}>
            <AccordionTrigger aria-describedby={noteId}>
              {step.title}
            </AccordionTrigger>
            <AccordionContent>
              <div className="text-muted-foreground">{step.body}</div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <p id={noteId} className="text-xs text-muted-foreground">
        One step is always shown. Open another step to move on; the current one
        closes on its own.
      </p>
    </div>
  );
}

export { RequiredOpenAccordion };
