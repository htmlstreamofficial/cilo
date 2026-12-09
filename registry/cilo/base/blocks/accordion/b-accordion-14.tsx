"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const RELEASES = [
  {
    version: "2.4.0",
    date: "2026-09-18",
    changes: [
      "Accordion blocks built on the stock primitive",
      "Searchable FAQ with hidden-until-found panels",
      "Lazy panels that keep their content once loaded",
    ],
  },
  {
    version: "2.3.2",
    date: "2026-09-11",
    changes: [
      "Seven more palettes, all in literal OKLCH",
      "Expand-all controls with a live open count",
    ],
  },
  {
    version: "2.3.0",
    date: "2026-09-09",
    changes: [
      "Combobox with chips, remote data and infinite scroll",
      "Calendar and nine date-picker compositions",
    ],
  },
];

// Version and date are passive metadata: the version names the release, the
// date sits at the far edge before the indicator, neither is a second target.
function ChangelogAccordion() {
  return (
    <Accordion multiple defaultValue={["2.4.0"]}>
      {RELEASES.map((release) => (
        <AccordionItem key={release.version} value={release.version}>
          <AccordionTrigger className="items-center">
            <span className="flex flex-1 items-center gap-3">
              <span className="font-mono">v{release.version}</span>
              <time
                dateTime={release.date}
                className="ms-auto text-xs font-normal text-muted-foreground"
              >
                {release.date}
              </time>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="flex list-disc flex-col gap-1 ps-4 text-muted-foreground">
              {release.changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export { ChangelogAccordion };
