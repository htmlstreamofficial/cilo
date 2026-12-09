"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const REVIEWS = [
  {
    value: "shadcn",
    name: "shadcn",
    initials: "CN",
    image: "https://github.com/shadcn.png",
    summary: "Design · Approved",
    body: "The spacing scale reads well. Ship it once the empty state copy is final.",
  },
  {
    value: "sam",
    name: "Sam Ortiz",
    initials: "SO",
    summary: "Engineering · Changes requested",
    body: "The list re-renders on every keystroke. Memoize the filter before this goes out.",
  },
  {
    value: "maxleiter",
    name: "maxleiter",
    initials: "ML",
    image: "https://github.com/maxleiter.png",
    summary: "Accessibility · Approved",
    body: "Headings, focus order and contrast all check out in both themes.",
  },
];

// The avatar names who each section is about; the name is text beside it, so
// the avatar is hidden from assistive tech, and initials keep its footprint.
function AvatarAccordion() {
  return (
    <Accordion defaultValue={["shadcn"]}>
      {REVIEWS.map((review) => (
        <AccordionItem key={review.value} value={review.value}>
          <AccordionTrigger className="items-center">
            <span className="flex items-center gap-3">
              <Avatar aria-hidden>
                {review.image && <AvatarImage src={review.image} alt="" />}
                <AvatarFallback>{review.initials}</AvatarFallback>
              </Avatar>
              <span className="flex flex-col gap-1">
                <span>{review.name}</span>
                <span className="text-xs font-normal text-muted-foreground">
                  {review.summary}
                </span>
              </span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            <div className="text-muted-foreground ps-11">{review.body}</div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export { AvatarAccordion };
