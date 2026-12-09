"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

export function TraceStatic() {
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <IconPlaceholder
            lucide="GitBranchIcon"
            hugeicons="GitBranchIcon"
            phosphor="GitBranchIcon"
            tabler="IconGitBranch"
            remixicon="RiGitBranchLine"
          />
        </TraceIcon>
        <TraceTitle>Created branch fix/frozen-lockfile</TraceTitle>
      </TraceLine>
    </Trace>
  );
}
