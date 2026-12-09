"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

const DRAFT = { id: "draft-q3-launch-plan", name: "Q3 launch plan" };

// Every save of one draft reuses its toast id, so the notice updates in place and restarts its timer.
function ToastOneNoticePerDraft() {
  const [lastSaved, setLastSaved] = React.useState<string | null>(null);
  const saves = React.useRef(0);

  function save() {
    saves.current += 1;
    const time = new Date().toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit",
    });
    setLastSaved(time);
    toast.add({
      id: `saved-${DRAFT.id}`,
      type: "success",
      title: `Draft saved: ${DRAFT.name}`,
      description:
        saves.current === 1
          ? `Saved at ${time}.`
          : `Saved at ${time} · ${saves.current} saves this session.`,
    });
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium">{DRAFT.name}</span>
        <span className="text-sm text-muted-foreground tabular-nums">
          {lastSaved ? `Saved ${lastSaved}` : "Not saved yet"}
        </span>
      </div>
      <Button variant="outline" className="self-start" onClick={save}>
        Save Draft
      </Button>
    </div>
  );
}

export { ToastOneNoticePerDraft };
