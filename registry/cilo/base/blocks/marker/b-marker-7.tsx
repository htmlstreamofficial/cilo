"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

function MarkerWithIcon() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-12 py-12">
      <Marker>
        <MarkerIcon>
          <IconPlaceholder
            lucide="GitBranchIcon"
            hugeicons="GitBranchIcon"
            phosphor="GitBranchIcon"
            tabler="IconGitBranch"
            remixicon="RiGitBranchLine"
          />
        </MarkerIcon>
        <MarkerContent>Switched to a new branch</MarkerContent>
      </Marker>
      <Marker variant="separator">
        <MarkerIcon>
          <IconPlaceholder
            lucide="SearchIcon"
            hugeicons="SearchIcon"
            phosphor="MagnifyingGlassIcon"
            tabler="IconSearch"
            remixicon="RiSearchLine"
          />
        </MarkerIcon>
        <MarkerContent>Explored 4 files</MarkerContent>
      </Marker>
      <Marker className="flex-col">
        <MarkerIcon>
          <IconPlaceholder
            lucide="BookOpenCheckIcon"
            hugeicons="BookOpen02Icon"
            phosphor="BookOpenIcon"
            tabler="IconBookmarks"
            remixicon="RiBookOpenLine"
          />
        </MarkerIcon>
        <MarkerContent>Syncing completed</MarkerContent>
      </Marker>
    </div>
  );
}

export { MarkerWithIcon };
