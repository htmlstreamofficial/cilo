"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type Phase = "idle" | "saving" | "saved" | "failed" | "unknown" | "checking";

function at() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

// One button carries the whole save: it waits without accepting a second
// click and ends on the real outcome; an unanswered save is checked, not resent.
function SaveWithOutcomeButton() {
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [message, setMessage] = React.useState("");
  const attempts = React.useRef(0);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const busy = phase === "saving" || phase === "checking";

  React.useEffect(() => () => clearTimeout(timer.current), []);

  function after(ms: number, then: () => void) {
    timer.current = setTimeout(then, ms);
  }

  // The demo server: the first save goes unanswered, the next fails offline.
  function save() {
    attempts.current += 1;
    const attempt = attempts.current;
    setPhase("saving");
    setMessage("");
    after(1200, () => {
      if (attempt === 1) {
        setPhase("unknown");
        setMessage("Didn't hear back. Check before saving again.");
      } else if (attempt === 2) {
        setPhase("failed");
        setMessage("Couldn't save: you're offline.");
      } else {
        setPhase("saved");
        setMessage(`Saved at ${at()}.`);
      }
    });
  }

  function check() {
    setPhase("checking");
    after(800, () => {
      setPhase("saved");
      setMessage(`It was saved at ${at()}; nothing was sent twice.`);
    });
  }

  const label = {
    idle: "Save changes",
    saving: "Saving…",
    saved: "Save changes",
    failed: "Retry save",
    unknown: "Check status",
    checking: "Checking…",
  }[phase];

  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <Button
        variant={phase === "unknown" ? "outline" : "default"}
        disabled={busy}
        onClick={phase === "unknown" ? check : save}
      >
        {busy && <Spinner data-icon="inline-start" aria-hidden="true" />}
        {label}
      </Button>
      <p role="status" className="text-muted-foreground">
        {message}
      </p>
    </div>
  );
}

export { SaveWithOutcomeButton };
