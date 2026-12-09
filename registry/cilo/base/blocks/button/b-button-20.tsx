"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

// The mic starts dictation; while it listens the control becomes one Stop
// pill with level bars, and stopping hands the words back as a transcript.
function ListeningButton() {
  const [listening, setListening] = React.useState(false);
  const [heard, setHeard] = React.useState<string | null>(null);

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-3 text-sm">
      {listening ? (
        <Button
          variant="secondary"
          onClick={() => {
            setListening(false);
            setHeard("Hold the pour until Thursday.");
          }}
        >
          <span aria-hidden className="flex h-3 items-end gap-0.5">
            {(["short", "tall", "mid"] as const).map((bar) => (
              <span
                key={bar}
                className={cn(
                  bar === "short" && "h-1.5",
                  bar === "tall" && "h-3",
                  bar === "mid" && "h-2",
                  "w-0.5 animate-pulse rounded-full bg-current motion-reduce:animate-none",
                )}
              />
            ))}
          </span>
          Listening · Stop
        </Button>
      ) : (
        <Button
          variant="outline"
          size="icon"
          aria-label="Dictate"
          onClick={() => {
            setHeard(null);
            setListening(true);
          }}
        >
          <IconPlaceholder
            lucide="MicIcon"
            hugeicons="Mic01Icon"
            phosphor="MicrophoneIcon"
            tabler="IconMicrophone"
            remixicon="RiMicLine"
          />
        </Button>
      )}
      <p aria-live="polite" className="text-muted-foreground">
        {listening ? "Listening…" : heard ? `Heard: ${heard}` : null}
      </p>
    </div>
  );
}

export { ListeningButton };
