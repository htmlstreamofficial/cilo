"use client";

import * as React from "react";

import { Badge } from "@/components/ui/badge";

// Comments tick up quietly; the export someone is waiting on is announced once
// when it is ready, with its subject, and focus stays where it was.
function AwaitedStatusBadge() {
  const [comments, setComments] = React.useState(4);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    const tick = setInterval(
      () => setComments((count) => Math.min(count + 1, 9)),
      2500,
    );
    const done = setTimeout(() => setReady(true), 4000);

    return () => {
      clearInterval(tick);
      clearTimeout(done);
    };
  }, []);

  return (
    <div className="flex w-full max-w-xs flex-col gap-2 text-sm">
      <ul className="flex flex-col divide-y">
        <li className="flex items-center justify-between gap-2 py-2">
          Comments
          <Badge variant="secondary">
            <span className="tabular-nums">{comments}</span>
          </Badge>
        </li>
        <li className="flex items-center justify-between gap-2 py-2">
          Q3 export
          {ready ? (
            <Badge variant="outline" className="bg-success/10 text-success">
              Ready
            </Badge>
          ) : (
            <Badge variant="outline">Processing</Badge>
          )}
        </li>
      </ul>
      <p role="status" className="sr-only">
        {ready ? "Q3 export is ready." : ""}
      </p>
    </div>
  );
}

export { AwaitedStatusBadge };
