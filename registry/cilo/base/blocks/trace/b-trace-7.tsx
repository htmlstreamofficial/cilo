"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

export function TraceLink() {
  return (
    <Trace className="max-w-sm">
      <a href="#link">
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
          <TraceTitle>Read apps/v4/lib/docs.ts</TraceTitle>
          <TraceIcon>
            <IconPlaceholder
              lucide="ChevronRightIcon"
              hugeicons="ArrowRight01Icon"
              phosphor="CaretRightIcon"
              tabler="IconChevronRight"
              remixicon="RiArrowRightSLine"
            />
          </TraceIcon>
        </TraceLine>
      </a>
      <a
        href="https://docs.astro.build/en/install-and-setup/"
        target="_blank"
        rel="noreferrer"
      >
        <TraceLine>
          <TraceIcon>
            <IconPlaceholder
              lucide="GlobeIcon"
              hugeicons="GlobeIcon"
              phosphor="GlobeIcon"
              tabler="IconWorld"
              remixicon="RiGlobalLine"
            />
          </TraceIcon>
          <TraceTitle>
            Install Astro | docs.astro.build
            <span className="sr-only"> (opens in a new tab)</span>
          </TraceTitle>
          <TraceIcon>
            <IconPlaceholder
              lucide="ArrowUpRightIcon"
              hugeicons="ArrowUpRight01Icon"
              phosphor="ArrowUpRightIcon"
              tabler="IconArrowUpRight"
              remixicon="RiArrowRightUpLine"
            />
          </TraceIcon>
        </TraceLine>
      </a>
    </Trace>
  );
}
