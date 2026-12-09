"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker";

function MarkerBorder() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3 py-12">
      <Marker variant="border">
        <MarkerIcon>
          <IconPlaceholder
            lucide="GitBranchIcon"
            hugeicons="GitBranchIcon"
            phosphor="GitBranchIcon"
            tabler="IconGitBranch"
            remixicon="RiGitBranchLine"
          />
        </MarkerIcon>
        <MarkerContent>Switched to release-candidate</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <IconPlaceholder
            lucide="SearchIcon"
            hugeicons="SearchIcon"
            phosphor="MagnifyingGlassIcon"
            tabler="IconSearch"
            remixicon="RiSearchLine"
          />
        </MarkerIcon>
        <MarkerContent>Reviewed 8 related files</MarkerContent>
      </Marker>
      <Marker variant="border">
        <MarkerIcon>
          <IconPlaceholder
            lucide="FileTextIcon"
            hugeicons="File01Icon"
            phosphor="FileTextIcon"
            tabler="IconFileText"
            remixicon="RiFileTextLine"
          />
        </MarkerIcon>
        <MarkerContent>Opened implementation notes</MarkerContent>
      </Marker>
    </div>
  );
}

export { MarkerBorder };
