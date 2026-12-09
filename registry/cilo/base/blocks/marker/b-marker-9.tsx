"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

// A marker as an accordion trigger's label, rendered as a span since a button
// holds only phrasing content; the note expands into the detail behind it.
function MarkerAccordion() {
  return (
    <Accordion className="w-full max-w-sm">
      <AccordionItem value="work">
        <AccordionTrigger>
          <Marker render={<span />}>
            <MarkerIcon>
              <IconPlaceholder
                lucide="ClockIcon"
                tabler="IconClock"
                hugeicons="Clock01Icon"
                phosphor="ClockIcon"
                remixicon="RiTimeLine"
              />
            </MarkerIcon>
            <MarkerContent>Worked for 42s</MarkerContent>
          </Marker>
        </AccordionTrigger>
        <AccordionContent>
          <p className="text-muted-foreground">
            Listed the files in the current directory and summarised what each
            one does.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export { MarkerAccordion };
