"use client";

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

// `value={null}` means the amount of work is unknown: the stock track stays
// empty, so the readout says so in words and no percent is shown or announced.
function ProgressIndeterminate() {
  return (
    <Progress
      value={null}
      getAriaValueText={() => "Size not known yet"}
      className="w-full max-w-sm"
    >
      <ProgressLabel>Preparing export…</ProgressLabel>
      <ProgressValue>{() => "Size not known yet"}</ProgressValue>
    </Progress>
  );
}

export { ProgressIndeterminate };
