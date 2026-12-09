"use client";

import * as React from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const FILES = [
  { name: "Q3 site survey — north elevation, revised.pdf", size: "2.4 MB" },
  { name: "Budget.xlsx", size: "88 KB" },
  { name: "Handover notes for the east wing contractor.docx", size: "31 KB" },
];

// The hint only appears while the name is cut off; the cut is visual, so the
// link's name is always the full text. Resizing the column checks again.
function FileLink({ name }: { name: string }) {
  const ref = React.useRef<HTMLAnchorElement>(null);
  const [truncated, setTruncated] = React.useState(false);

  React.useEffect(() => {
    const link = ref.current;
    if (!link) return;
    const measure = () => setTruncated(link.scrollWidth > link.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(link);
    return () => observer.disconnect();
  }, []);

  return (
    <Tooltip disabled={!truncated}>
      <TooltipTrigger
        render={
          <a
            ref={ref}
            href={`/files/${encodeURIComponent(name)}`}
            className="min-w-0 flex-1 truncate underline-offset-4 hover:underline"
          />
        }
      >
        {name}
      </TooltipTrigger>
      <TooltipContent>{name}</TooltipContent>
    </Tooltip>
  );
}

function TruncatedNameTooltip() {
  return (
    <ul className="flex w-full max-w-64 flex-col divide-y text-sm">
      {FILES.map((file) => (
        <li key={file.name} className="flex items-center gap-3 py-2">
          <FileLink name={file.name} />
          <span className="shrink-0 text-muted-foreground tabular-nums">
            {file.size}
          </span>
        </li>
      ))}
    </ul>
  );
}

export { TruncatedNameTooltip };
