"use client";

import * as React from "react";
import { PreviewCard } from "@base-ui/react/preview-card";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

type Term = {
  id: string;
  term: string;
  summary: string;
  detail: string;
};

const TERMS = {
  order: {
    id: "glossary-purchase-order",
    term: "Purchase order",
    summary:
      "An approved request to buy goods at an agreed price, issued before the invoice.",
    detail: "Orders above the approval limit need a second approver.",
  },
  match: {
    id: "glossary-three-way-match",
    term: "Three-way match",
    summary:
      "A check that the invoice, the purchase order and the delivery receipt agree.",
    detail: "A mismatch holds the payment until someone resolves it.",
  },
} satisfies Record<string, Term>;

function TermLink({
  term,
  handle,
  children,
}: {
  term: Term;
  handle: PreviewCard.Handle<Term>;
  children: React.ReactNode;
}) {
  return (
    <HoverCardTrigger
      handle={handle}
      payload={term}
      delay={300}
      render={
        <a
          href={`#${term.id}`}
          className="underline decoration-dotted underline-offset-4"
        />
      }
    >
      {children}
    </HoverCardTrigger>
  );
}

// The links lead to glossary entries on the same page; the card repeats only
// their first sentence, so following the link always gives the full entry.
function GlossaryTermHoverCard() {
  const [handle] = React.useState(() => PreviewCard.createHandle<Term>());
  const headingId = React.useId();

  return (
    <div className="flex max-w-md flex-col gap-6 text-sm leading-relaxed">
      <p>
        Each invoice is matched against its{" "}
        <TermLink term={TERMS.order} handle={handle}>
          purchase order
        </TermLink>{" "}
        before payment; the{" "}
        <TermLink term={TERMS.match} handle={handle}>
          three-way match
        </TermLink>{" "}
        runs overnight.
      </p>
      <section aria-labelledby={headingId} className="flex flex-col gap-3">
        <h3 id={headingId} className="font-semibold">
          Glossary
        </h3>
        <dl className="flex flex-col gap-3">
          {Object.values(TERMS).map((term) => (
            <div key={term.id} className="flex flex-col gap-0.5">
              <dt id={term.id} className="font-medium">
                {term.term}
              </dt>
              <dd className="text-muted-foreground">
                {term.summary} {term.detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <HoverCard handle={handle}>
        {({ payload }) => {
          // The stock HoverCard wrapper types its payload as unknown.
          const term = payload as Term | undefined;

          return term ? (
            <HoverCardContent className="w-72">
              <div className="flex flex-col gap-1">
                <p className="font-semibold">{term.term}</p>
                <p className="text-sm">{term.summary}</p>
              </div>
            </HoverCardContent>
          ) : null;
        }}
      </HoverCard>
    </div>
  );
}

export { GlossaryTermHoverCard };
