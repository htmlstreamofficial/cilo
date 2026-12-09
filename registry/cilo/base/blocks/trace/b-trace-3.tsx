"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Trace, TraceIcon, TraceLine, TraceTitle } from "@/components/ui/trace";

export function TraceStatus() {
  return (
    <Trace className="max-w-sm">
      <TraceLine>
        <TraceIcon>
          <IconPlaceholder
            lucide="CircleCheckIcon"
            hugeicons="CheckmarkCircle02Icon"
            phosphor="CheckCircleIcon"
            tabler="IconCircleCheck"
            remixicon="RiCheckboxCircleLine"
          />
        </TraceIcon>
        <TraceTitle>Ran pnpm install</TraceTitle>
      </TraceLine>
      <TraceLine status="error">
        <TraceIcon>
          <IconPlaceholder
            lucide="CircleAlertIcon"
            hugeicons="AlertCircleIcon"
            phosphor="WarningCircleIcon"
            tabler="IconAlertCircle"
            remixicon="RiErrorWarningLine"
          />
        </TraceIcon>
        <TraceTitle>Failed to run pnpm lint</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <IconPlaceholder
            lucide="LoaderCircleIcon"
            hugeicons="Loading03Icon"
            phosphor="SpinnerIcon"
            tabler="IconLoader"
            remixicon="RiLoaderLine"
            className="animate-spin"
          />
        </TraceIcon>
        <TraceTitle>Running pnpm build</TraceTitle>
      </TraceLine>
      <TraceLine status="pending">
        <TraceIcon>
          <IconPlaceholder
            lucide="CircleIcon"
            hugeicons="CircleIcon"
            phosphor="CircleIcon"
            tabler="IconCircle"
            remixicon="RiCircleLine"
          />
        </TraceIcon>
        <TraceTitle>Run pnpm test</TraceTitle>
      </TraceLine>
    </Trace>
  );
}
