"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

export function TraceGroupDemo() {
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <IconPlaceholder
            lucide="SearchIcon"
            hugeicons="Search01Icon"
            phosphor="MagnifyingGlassIcon"
            tabler="IconSearch"
            remixicon="RiSearchLine"
          />
        </TraceIcon>
        <TraceTitle>Searched for minimumReleaseAge</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <IconPlaceholder
            lucide="FileTextIcon"
            hugeicons="File01Icon"
            phosphor="FileTextIcon"
            tabler="IconFileText"
            remixicon="RiFileTextLine"
          />
        </TraceIcon>
        <TraceTitle>Read pnpm-workspace.yaml</TraceTitle>
      </TraceLine>
      <TraceLine>
        <TraceIcon>
          <IconPlaceholder
            lucide="TerminalIcon"
            hugeicons="CommandLineIcon"
            phosphor="TerminalIcon"
            tabler="IconTerminal"
            remixicon="RiTerminalLine"
          />
        </TraceIcon>
        <TraceTitle>Ran pnpm install</TraceTitle>
      </TraceLine>
    </Trace>
  );
}
