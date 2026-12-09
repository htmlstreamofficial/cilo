"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";

// The group's name comes from a visible heading, so assistive technology
// announces the subject on entry; members stay in the normal Tab sequence.
function LabelledGroup() {
  const headingId = React.useId();

  return (
    <div className="flex flex-col items-start gap-2">
      <p id={headingId} className="text-sm font-medium">
        Invoice #1042
      </p>
      <ButtonGroup aria-labelledby={headingId}>
        <Button variant="outline">Preview</Button>
        <Button variant="outline">Send</Button>
        <Button variant="outline">Mark as paid</Button>
      </ButtonGroup>
    </div>
  );
}

export { LabelledGroup };
