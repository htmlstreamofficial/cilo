import { Badge } from "@/components/ui/badge";

const QUEUES: { label: string; count: number | null }[] = [
  { label: "Open issues", count: 12 },
  { label: "Blocked", count: 0 },
  { label: "Waiting on vendor", count: null },
];

// Zero is a count and stays visible for comparison; a count that didn't load
// shows a dash and says so, so it can never read as zero.
function UnknownZeroCountBadge() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2 text-sm">
      <ul className="flex flex-col divide-y">
        {QUEUES.map((queue) => (
          <li
            key={queue.label}
            className="flex items-center justify-between gap-2 py-2"
          >
            {queue.label}
            {queue.count === null ? (
              <Badge variant="outline">
                <span aria-hidden="true">—</span>
                <span className="sr-only">count unavailable</span>
              </Badge>
            ) : (
              <Badge variant="secondary">
                <span className="tabular-nums">{queue.count}</span>
              </Badge>
            )}
          </li>
        ))}
      </ul>
      <p className="text-xs text-muted-foreground">
        — means the count couldn&apos;t be loaded.
      </p>
    </div>
  );
}

export { UnknownZeroCountBadge };
