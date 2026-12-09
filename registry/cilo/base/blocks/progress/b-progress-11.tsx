"use client";

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

type Phase = {
  name: string;
  done: number;
  total: number;
  unit: string;
  state: "done" | "now" | "waiting";
};

const PHASES: Phase[] = [
  { name: "Scan", done: 12480, total: 12480, unit: "files", state: "done" },
  { name: "Copy", done: 1.2, total: 3.4, unit: "GB", state: "now" },
  { name: "Verify", done: 0, total: 3.4, unit: "GB", state: "waiting" },
];

function amount(phase: Phase) {
  return phase.state === "waiting"
    ? "Waiting"
    : phase.state === "done"
      ? `Done · ${phase.total.toLocaleString("en-US")} ${phase.unit}`
      : `${phase.done} of ${phase.total} ${phase.unit}`;
}

// Each phase keeps its own unit; files scanned and gigabytes copied are not
// the same work, so no overall percent is drawn over them.
function PhasesProgress() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <p className="text-sm font-medium">Backing up Photos</p>
      <ol className="flex flex-col gap-4">
        {PHASES.map((phase) => (
          <li
            key={phase.name}
            aria-current={phase.state === "now" ? "step" : undefined}
          >
            <Progress
              value={phase.done}
              max={phase.total}
              getAriaValueText={() => amount(phase)}
            >
              <ProgressLabel>
                {phase.state === "now" ? `${phase.name} · now` : phase.name}
              </ProgressLabel>
              <ProgressValue>{() => amount(phase)}</ProgressValue>
            </Progress>
          </li>
        ))}
      </ol>
      <p className="text-xs text-muted-foreground">
        Phases run in order; each one measures its own work.
      </p>
    </div>
  );
}

export { PhasesProgress };
