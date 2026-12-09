"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = [
  {
    value: "export",
    question: "Can I export my data?",
    answer:
      "Yes. A full export as JSON or CSV is available under Settings and arrives by email when it is ready, usually within minutes.",
  },
  {
    value: "delete",
    question: "How do I delete my account?",
    answer:
      "Account deletion is under Settings as well. Data is removed within thirty days, and an export can be requested first.",
  },
  {
    value: "sso",
    question: "Do you support single sign-on?",
    answer:
      "SAML and OIDC single sign-on are included on the Team plan and can be enforced for every member of the workspace.",
  },
];

// Closed panels stay in the DOM as hidden-until-found, so the browser's own
// find-in-page reveals the matching section instead of skipping it.
function SearchableFaqAccordion() {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs text-muted-foreground">
        Search the page for &quot;SAML&quot; (⌘F or Ctrl+F): the matching answer
        opens on its own.
      </p>
      <Accordion hiddenUntilFound>
        {FAQ.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>
              <div className="text-muted-foreground">{item.answer}</div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export { SearchableFaqAccordion };
