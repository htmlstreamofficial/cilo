"use client";

import * as React from "react";

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

// Joined vertically, the segments share horizontal seams and round the outer ends.
// All is an explicit filter, so pressing the chosen item again keeps it chosen.
function ToggleGroupVerticalOutline() {
  const [status, setStatus] = React.useState("all");

  return (
    <ToggleGroup
      variant="outline"
      size="sm"
      orientation="vertical"
      spacing={0}
      value={[status]}
      onValueChange={(value) => value[0] && setStatus(value[0])}
      aria-label="Status"
    >
      <ToggleGroupItem value="all">All</ToggleGroupItem>
      <ToggleGroupItem value="active">Active</ToggleGroupItem>
      <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
      <ToggleGroupItem value="archived">Archived</ToggleGroupItem>
    </ToggleGroup>
  );
}

export { ToggleGroupVerticalOutline };
