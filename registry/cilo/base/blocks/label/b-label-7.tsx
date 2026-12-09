import * as React from "react";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

// A long name wraps beside its Switch instead of truncating, and the switch stays
// level with the first line.
function LabelLong() {
  const id = React.useId();

  return (
    <div className="flex max-w-xs items-start justify-between gap-4">
      <Label htmlFor={`${id}-public`}>
        <span className="leading-snug">
          Allow collaborators outside your organization to view shared
          dashboards without signing in
        </span>
      </Label>
      <Switch id={`${id}-public`} defaultChecked />
    </div>
  );
}

export { LabelLong };
