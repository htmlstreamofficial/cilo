"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SERVICES = [
  {
    value: "api",
    title: "Public API",
    summary: "Operational · 99.99% over 30 days",
    body: "All regions are serving traffic normally. The last incident was a partial degradation in the EU region three weeks ago, resolved within eleven minutes.",
  },
  {
    value: "dashboard",
    title: "Dashboard",
    summary: "Degraded · slow page loads in one region",
    body: "Page loads in the US-East region are two to three times slower than usual while a database index is rebuilt. No data is affected.",
  },
  {
    value: "billing",
    title: "Billing",
    summary: "Operational · invoices sent on schedule",
    body: "Invoicing, payments and receipts are running normally. Scheduled maintenance on the payment provider is announced a week ahead.",
  },
];

// A persistent summary under each heading lets the person decide whether to
// open at all — it stays visible closed and reads as context, not as detail.
function SummaryAccordion() {
  return (
    <Accordion defaultValue={["dashboard"]}>
      {SERVICES.map((service) => (
        <AccordionItem key={service.value} value={service.value}>
          <AccordionTrigger>
            <span className="flex flex-col gap-1">
              <span>{service.title}</span>
              <span className="text-xs font-normal text-muted-foreground">
                {service.summary}
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="text-muted-foreground">{service.body}</div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export { SummaryAccordion };
