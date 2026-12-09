import * as React from "react";

import { ScrollArea } from "@/components/ui/scroll-area";

const NOTES = [
  "Invoices can now be split across two payment methods.",
  "Exports keep the column order you set in the table.",
  "Search finds customers by phone number as well as by email.",
  "Reminders skip weekends when the due date allows it.",
  "The audit log lists who changed a tax rate, and when.",
  "Credit notes carry the number of the invoice they correct.",
  "Recurring invoices can pause for a month without being cancelled.",
  "Bank feeds reconnect on their own after a password change.",
  "Draft invoices show who last edited them.",
  "Currency rates are fetched at the time of payment, not of sending.",
];

// Base UI marks the scroll area data-overflow-y-start/end only while content is hidden in
// that direction, so each fade shows exactly where more text is, and none when it fits.
function EdgeFadeScrollArea() {
  const headingId = React.useId();

  return (
    <section
      aria-labelledby={headingId}
      className="group/notes flex w-full max-w-sm flex-col gap-2"
    >
      <h3 id={headingId} className="text-sm font-medium">
        What&apos;s new in 2.4
      </h3>
      <div className="relative rounded-md border bg-background">
        <ScrollArea className="h-56 rounded-md">
          <ul className="flex flex-col gap-3 p-4 text-sm">
            {NOTES.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </ScrollArea>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute start-0 end-3 top-0 h-10 rounded-ss-md bg-linear-to-b from-background to-transparent opacity-0 transition-opacity group-has-[[data-overflow-y-start]]/notes:opacity-100 motion-reduce:transition-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute start-0 end-3 bottom-0 h-10 rounded-es-md bg-linear-to-t from-background to-transparent opacity-0 transition-opacity group-has-[[data-overflow-y-end]]/notes:opacity-100 motion-reduce:transition-none"
        />
      </div>
    </section>
  );
}

export { EdgeFadeScrollArea };
