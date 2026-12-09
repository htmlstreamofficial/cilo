import * as React from "react";

import { Separator } from "@/components/ui/separator";

const FIGURES = [
  { label: "Balance", value: "$4,280" },
  { label: "Due on Oct 31", value: "$640" },
  { label: "Credit left", value: "$1,120" },
];

// One separator per arrangement: the one not shown is display:none, so the
// announced orientation always matches the line you see.
function OrientationFollowsLayout() {
  return (
    <div className="@container w-full max-w-xl">
      <div className="flex flex-col gap-4 text-sm @md:flex-row">
        {FIGURES.map((figure, index) => (
          <React.Fragment key={figure.label}>
            {index > 0 && (
              <>
                <Separator className="@md:hidden" />
                <Separator
                  orientation="vertical"
                  className="hidden @md:block"
                />
              </>
            )}
            <div className="flex flex-1 flex-col gap-1">
              <span className="text-muted-foreground">{figure.label}</span>
              <span className="text-xl font-semibold tabular-nums">
                {figure.value}
              </span>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export { OrientationFollowsLayout };
