import * as React from "react";

import { Bubble, BubbleContent } from "@/components/ui/bubble";
import {
  Message,
  MessageContent,
  MessageFooter,
} from "@/components/ui/message";

const sources = [
  { title: "Daily log, 14 Sept", ref: "DL-0914" },
  { title: "RFI log, Level 2 deck", ref: "rfi.example" },
  { title: "Hourly forecast", ref: "weather.example" },
];

// Each [n] mark links to its entry in the Sources list below the reply, which
// lights up as the link's target, so the reader sees which source it named.
function MessageCitations() {
  const id = React.useId();

  function cite(n: number) {
    return (
      <sup>
        <a
          href={`#${id}-source-${n}`}
          aria-label={`Source ${n}: ${sources[n - 1]!.title}`}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          [{n}]
        </a>
      </sup>
    );
  }

  return (
    <Message className="max-w-md">
      <MessageContent>
        <Bubble variant="ghost">
          <BubbleContent>
            Hold the pour to Thursday. Rain is forecast from 2 pm Wednesday
            {cite(3)}, and two RFIs on the Level 2 deck are still open
            {cite(2)}. The rebar inspection passed on Monday{cite(1)}.
          </BubbleContent>
        </Bubble>
        <MessageFooter>
          <div className="flex flex-col gap-1">
            <span id={`${id}-sources`} className="font-medium">
              Sources
            </span>
            <ol
              aria-labelledby={`${id}-sources`}
              className="flex flex-col gap-1 text-muted-foreground"
            >
              {sources.map((source, index) => (
                <li
                  key={source.ref}
                  id={`${id}-source-${index + 1}`}
                  className="-mx-1 rounded-sm px-1 target:bg-muted target:text-foreground"
                >
                  [{index + 1}] {source.title} · {source.ref}
                </li>
              ))}
            </ol>
          </div>
        </MessageFooter>
      </MessageContent>
    </Message>
  );
}

export { MessageCitations };
