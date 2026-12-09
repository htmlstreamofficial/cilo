"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";

const SECTIONS = [
  {
    id: "processing",
    title: "Processing time",
    body: ["Orders placed before 2 pm ship the same business day."],
  },
  {
    id: "rates",
    title: "Shipping rates",
    body: [
      "Standard, 3–5 business days: $4.95, free on orders over $50.",
      "Express, 1–2 business days: $12.95.",
      "Overnight, next business day: $24.95.",
      "Store pickup, ready in 2 hours: free.",
      "Rates are set at checkout from the weight of the order and the address it goes to, and a heavy item is priced on its own.",
    ],
  },
  {
    id: "international",
    title: "International orders",
    body: [
      "We ship to 40 countries. Duties and taxes are collected at checkout, so nothing is due on delivery.",
      "Delivery takes 6–12 business days and every parcel is tracked.",
    ],
  },
  {
    id: "returns",
    title: "Returns",
    body: [
      "Return any unworn item within 30 days of delivery for a refund or an exchange.",
      "Start a return from your order page and print the prepaid label, or drop the parcel at any store.",
      "Final-sale items, gift cards and opened personal-care products can't be returned.",
      "An exchange ships as soon as the return is scanned, so you don't wait for it to arrive.",
    ],
  },
  {
    id: "refunds",
    title: "Refunds",
    body: ["Refunds reach the original payment method within 5 business days."],
  },
];

// The section being read is the last one whose top has passed a line a quarter down the
// scroll area; at the end of the scroll the last one wins, however short it is.
function readingSection(root: HTMLElement, scroller: HTMLElement) {
  const sections = Array.from(root.querySelectorAll("section"));
  const end = scroller.scrollHeight - scroller.clientHeight - 1;
  if (scroller.scrollTop >= end) return sections.length - 1;
  const box = root.getBoundingClientRect();
  const line = box.top + box.height * 0.25;
  let index = 0;
  sections.forEach((s, i) => {
    if (s.getBoundingClientRect().top <= line) index = i;
  });

  return index;
}

// Scrolling moves one aria-current mark in the outline, and nothing else: focus stays
// put and nothing is announced. The outline's links jump to their sections.
function ScrollspyScrollArea() {
  const id = React.useId();
  const frame = React.useRef(0);
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // Scroll events don't bubble, so the root listens in the capture phase, once a frame.
  const track = (event: React.UIEvent<HTMLDivElement>) => {
    if (frame.current) return;
    const root = event.currentTarget;
    const scroller = event.target as HTMLElement;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      setCurrent(readingSection(root, scroller));
    });
  };

  return (
    <div className="flex w-full max-w-2xl gap-6">
      <ScrollArea
        onScrollCapture={track}
        className="h-80 flex-1 rounded-md border"
      >
        <article className="flex flex-col gap-6 p-4">
          {SECTIONS.map((s) => (
            <section
              key={s.id}
              id={`${id}-${s.id}`}
              aria-labelledby={`${id}-${s.id}-title`}
              className="flex flex-col gap-2"
            >
              <h3 id={`${id}-${s.id}-title`} className="font-medium">
                {s.title}
              </h3>
              {s.body.map((line) => (
                <p key={line} className="text-sm text-muted-foreground">
                  {line}
                </p>
              ))}
            </section>
          ))}
        </article>
      </ScrollArea>
      <nav aria-label="On this page" className="w-40 shrink-0">
        <ul className="flex flex-col gap-2 text-sm">
          {SECTIONS.map((s, index) => (
            <li key={s.id}>
              <a
                href={`#${id}-${s.id}`}
                aria-current={index === current ? "location" : undefined}
                className={cn(
                  "text-muted-foreground hover:text-foreground",
                  index === current && "font-medium text-foreground",
                )}
              >
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export { ScrollspyScrollArea };
