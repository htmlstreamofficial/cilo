"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// The name and the hint both say what pressing does next; the hint stays open
// through the press, so it changes in place instead of keeping the old wording.
function HintFollowsAction() {
  const [muted, setMuted] = React.useState(false);
  const label = muted ? "Unmute" : "Mute";

  return (
    <Tooltip>
      <TooltipTrigger
        closeOnClick={false}
        onClick={() => setMuted((value) => !value)}
        render={<Button variant="outline" size="icon" />}
      >
        {muted ? (
          <IconPlaceholder
            lucide="VolumeOffIcon"
            hugeicons="VolumeOffIcon"
            phosphor="SpeakerSlashIcon"
            tabler="IconVolumeOff"
            remixicon="RiVolumeMuteLine"
          />
        ) : (
          <IconPlaceholder
            lucide="Volume2Icon"
            hugeicons="VolumeHighIcon"
            phosphor="SpeakerHighIcon"
            tabler="IconVolume"
            remixicon="RiVolumeUpLine"
          />
        )}
        <span className="sr-only">{label}</span>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export { HintFollowsAction };
