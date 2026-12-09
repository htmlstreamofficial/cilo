"use client";

import * as React from "react";
import { PreviewCard } from "@base-ui/react/preview-card";

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";

type Source = {
  n: number;
  title: string;
  kind: string;
  domain: string;
  href: string;
};

const SOURCES: Record<number, Source> = {
  1: {
    n: 1,
    title: "Hourly forecast, Harlow",
    kind: "Web",
    domain: "weather.example.com",
    href: "https://weather.example.com/harlow",
  },
  2: {
    n: 2,
    title: "Concrete pour schedule",
    kind: "File",
    domain: "pour-schedule.pdf",
    href: "https://files.example.com/pour-schedule.pdf",
  },
};

// Each mark is a real link to its source, named so the number means something
// out of context; padding offset by negative margin widens its hit area to 27 px.
function Citation({
  source,
  handle,
}: {
  source: Source;
  handle: PreviewCard.Handle<Source>;
}) {
  return (
    <HoverCardTrigger
      handle={handle}
      payload={source}
      delay={75}
      render={
        <a
          href={source.href}
          aria-label={`Source ${source.n}: ${source.title}`}
          className="-mx-1.5 -my-1.5 px-1.5 py-1.5 align-super text-xs font-medium text-primary underline-offset-2 hover:underline"
        />
      }
    >
      [{source.n}]
    </HoverCardTrigger>
  );
}

// One card serves every citation: it moves to the current mark and swaps its
// content, and opens above it so the text still to be read stays visible.
function CitationHoverCard() {
  const [handle] = React.useState(() => PreviewCard.createHandle<Source>());

  return (
    <>
      <p className="max-w-md text-sm leading-relaxed">
        Rain is likely after 2 PM on Thursday
        <Citation source={SOURCES[1]!} handle={handle} />, so the slab pour
        moves to Friday morning, the next slot the crew has open
        <Citation source={SOURCES[2]!} handle={handle} />.
      </p>
      <HoverCard handle={handle}>
        {({ payload }) => {
          // The stock HoverCard wrapper types its payload as unknown.
          const source = payload as Source | undefined;

          return source ? (
            <HoverCardContent side="top" className="w-64">
              <div className="flex flex-col gap-0.5">
                <p className="font-medium">{source.title}</p>
                <p className="text-xs text-muted-foreground">
                  {source.kind} · {source.domain}
                </p>
              </div>
            </HoverCardContent>
          ) : null;
        }}
      </HoverCard>
    </>
  );
}

export { CitationHoverCard };
