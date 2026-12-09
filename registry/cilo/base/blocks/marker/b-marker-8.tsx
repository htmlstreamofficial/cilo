"use client";

import { toast } from "sonner";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

function MarkerLinkButton() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-8 py-12">
      <Marker render={<a href="#links-and-buttons" />}>
        <MarkerIcon>
          <IconPlaceholder
            lucide="GitBranchIcon"
            hugeicons="GitBranchIcon"
            phosphor="GitBranchIcon"
            tabler="IconGitBranch"
            remixicon="RiGitBranchLine"
          />
        </MarkerIcon>
        <MarkerContent>View the pull request</MarkerContent>
      </Marker>
      <Marker
        render={
          <button
            type="button"
            className="transition-colors hover:text-foreground"
            onClick={() => toast("You clicked the revert button")}
          />
        }
      >
        <MarkerIcon>
          <IconPlaceholder
            lucide="RotateCcwIcon"
            hugeicons="RefreshIcon"
            phosphor="ArrowClockwiseIcon"
            tabler="IconRefresh"
            remixicon="RiRefreshLine"
          />
        </MarkerIcon>
        <MarkerContent>Revert this change</MarkerContent>
      </Marker>
    </div>
  );
}

export { MarkerLinkButton };
