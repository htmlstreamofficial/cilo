"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const REVIEWS = [
  {
    name: "Inès Moreau",
    rating: 5,
    text: "The room faced the courtyard, so the street noise never reached us, and the staff had a cot ready before we asked. Breakfast ran until eleven, which saved our last morning, and the bar made the best negroni of the trip.",
  },
  {
    name: "Kim Tran",
    rating: 4,
    text: "Quiet room, quick check-in.",
  },
  {
    name: "Daniel Okafor",
    rating: 3,
    text: "Lovely building and a great location near the station, but the lift was out for two of our four nights and we were on the fifth floor. The front desk offered a room change on the second day; by then we had unpacked and stayed put.",
  },
];

type Review = (typeof REVIEWS)[number];

// More shows only while the clamp cuts (none on SSR until measured); clamped text
// stays in the accessibility tree, so the toggle is visual only.
function ClampedReview({ review }: { review: Review }) {
  const id = React.useId();
  const text = React.useRef<HTMLParagraphElement>(null);
  const focused = React.useRef(false);
  const [open, setOpen] = React.useState(false);
  const [toggle, setToggle] = React.useState(false);

  // A focused toggle outlives a resize that ends the cut, so focus never drops;
  // the next measurement after blur drops it, never the blur itself.
  React.useLayoutEffect(() => {
    const node = text.current;
    if (!node || open) return;
    const measure = () =>
      setToggle(node.scrollHeight > node.clientHeight + 1 || focused.current);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [open]);

  return (
    <li className="flex flex-col gap-1">
      <p className="text-sm font-medium">
        {review.name}{" "}
        <span className="font-normal text-muted-foreground">
          · {review.rating} of 5
        </span>
      </p>
      <p
        id={id}
        ref={text}
        className={cn(open ? "text-sm" : "line-clamp-2 text-sm")}
      >
        {review.text}
      </p>
      {toggle || open ? (
        <Button
          variant="link"
          size="sm"
          className="self-start p-0"
          aria-expanded={open}
          aria-controls={id}
          onFocus={() => {
            focused.current = true;
          }}
          onBlur={() => {
            focused.current = false;
          }}
          onClick={() => setOpen(!open)}
        >
          {open ? "Less" : "More"}
        </Button>
      ) : null}
    </li>
  );
}

function MeasuredClamp() {
  return (
    <ul className="flex w-full max-w-sm flex-col gap-4">
      {REVIEWS.map((review) => (
        <ClampedReview key={review.name} review={review} />
      ))}
    </ul>
  );
}

export { MeasuredClamp };
