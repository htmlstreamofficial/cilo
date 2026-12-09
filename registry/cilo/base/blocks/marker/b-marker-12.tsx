import * as React from "react";

import { Marker, MarkerContent } from "@/components/ui/marker";

const MESSAGES = [
  {
    id: "m1",
    from: "Ana Ruiz",
    time: "09:12",
    text: "Crane slot moved to Thursday.",
  },
  {
    id: "m2",
    from: "Ken Ito",
    time: "09:40",
    text: "Steel delivery confirmed for 7:00.",
  },
  {
    id: "m3",
    from: "Ana Ruiz",
    time: "09:41",
    text: "Great, I'll tell the site team.",
  },
];

const FIRST_UNREAD = 1;

// The unread boundary is a separator in the reading order; its name says how
// many messages are below, since the visible label alone doesn't.
function MarkerUnread() {
  const unread = MESSAGES.length - FIRST_UNREAD;
  const noun = unread === 1 ? "message" : "messages";

  return (
    <div
      role="log"
      aria-label="Site coordination"
      className="flex w-full max-w-sm flex-col gap-4"
    >
      {MESSAGES.map((message, index) => (
        <React.Fragment key={message.id}>
          {index === FIRST_UNREAD && (
            <Marker
              variant="separator"
              role="separator"
              aria-label={`${unread} unread ${noun} below`}
            >
              <MarkerContent>
                {unread} new {noun}
              </MarkerContent>
            </Marker>
          )}
          <div className="flex flex-col gap-1 text-sm">
            <p>
              <span className="font-medium">{message.from}</span>{" "}
              <time
                dateTime={`2026-10-12T${message.time}`}
                className="text-muted-foreground tabular-nums"
              >
                {message.time}
              </time>
            </p>
            <p>{message.text}</p>
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

export { MarkerUnread };
