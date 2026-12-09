"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

// Below this width the labels would crowd, so the group stacks instead.
const STACK_BELOW = 360;

// The group turns vertical when its frame is narrow, keeping full labels and
// order; the same buttons re-render in place, so focus stays where it was.
function StackingButtonGroup() {
  const [vertical, setVertical] = React.useState(false);
  const frameRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() =>
      setVertical(frame.clientWidth < STACK_BELOW),
    );
    observer.observe(frame);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className="w-full max-w-md min-w-40 resize-x overflow-hidden rounded-lg border p-3"
    >
      <ButtonGroup
        aria-label="Review actions"
        orientation={vertical ? "vertical" : "horizontal"}
      >
        <Button variant="outline">Approve</Button>
        <Button variant="outline">Request changes</Button>
        <Button variant="outline">Reassign</Button>
      </ButtonGroup>
    </div>
  );
}

export { StackingButtonGroup };
