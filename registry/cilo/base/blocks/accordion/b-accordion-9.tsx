"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const SPECS = [
  {
    value: "dimensions",
    title: "Dimensions and weight",
    body: "312 × 228 × 14 mm, 1.2 kg with the standard battery fitted.",
  },
  {
    value: "power",
    title: "Power requirements",
    body: "65 W USB-C charger, 100–240 V input. Runs from any PD 3.0 source.",
  },
  {
    value: "compatibility",
    title: "Compatibility",
    body: "Ships with drivers for the three major desktop platforms; mobile apps pair over the same account.",
  },
];

// The parent opens one section at a time, the child group several; its panel
// stays mounted, so closing the parent keeps which child sections were open.
function NestedAccordion() {
  return (
    <Accordion defaultValue={["details"]}>
      <AccordionItem value="overview">
        <AccordionTrigger>Product overview</AccordionTrigger>
        <AccordionContent>
          <p className="text-muted-foreground">
            Built for environments where uptime matters more than novelty:
            serviceable parts, a five-year firmware commitment and no forced
            cloud dependency.
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="details">
        <AccordionTrigger>Technical details</AccordionTrigger>
        <AccordionContent keepMounted>
          <div className="border-s ps-4">
            <Accordion multiple defaultValue={["dimensions"]}>
              {SPECS.map((spec) => (
                <AccordionItem key={spec.value} value={spec.value}>
                  <AccordionTrigger>{spec.title}</AccordionTrigger>
                  <AccordionContent>
                    <div className="text-muted-foreground">{spec.body}</div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping and returns</AccordionTrigger>
        <AccordionContent>
          <p className="text-muted-foreground">
            Free standard shipping above the minimum order value and a
            thirty-day return window on unopened units.
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

export { NestedAccordion };
