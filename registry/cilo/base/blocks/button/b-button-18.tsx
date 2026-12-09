"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";

// 134 -> "2:14".
function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// A live call as a control: the clock ticks and the hang-up sits inside the
// capsule. Ending is one way, so the ended state keeps the time but no button.
function HangUpButton() {
  const [seconds, setSeconds] = React.useState(134);
  const [live, setLive] = React.useState(true);
  const ended = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!live) {
      ended.current?.focus();
      return;
    }
    const tick = setInterval(() => setSeconds((n) => n + 1), 1000);

    return () => clearInterval(tick);
  }, [live]);

  if (!live) {
    return (
      <div
        ref={ended}
        role="group"
        aria-label="Call with Dana Reyes"
        tabIndex={-1}
        className="inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm text-muted-foreground outline-none"
      >
        <IconPlaceholder
          lucide="PhoneOffIcon"
          hugeicons="CallEnd01Icon"
          phosphor="PhoneDisconnectIcon"
          tabler="IconPhoneOff"
          remixicon="RiCloseCircleLine"
          className="size-4"
        />
        Call ended
        <span className="tabular-nums">{clock(seconds)}</span>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="On the phone with Dana Reyes"
      className="inline-flex h-9 items-center gap-2 rounded-full bg-muted ps-3.5 pe-1 text-sm"
    >
      <IconPlaceholder
        lucide="PhoneIcon"
        hugeicons="CallIcon"
        phosphor="PhoneIcon"
        tabler="IconPhone"
        remixicon="RiPhoneLine"
        className="size-4 text-muted-foreground"
      />
      On the phone
      <span role="timer" className="text-muted-foreground tabular-nums">
        {clock(seconds)}
      </span>
      <Button
        variant="destructive"
        size="icon-sm"
        aria-label="Hang up on Dana"
        onClick={() => setLive(false)}
      >
        <IconPlaceholder
          lucide="PhoneOffIcon"
          hugeicons="CallEnd01Icon"
          phosphor="PhoneDisconnectIcon"
          tabler="IconPhoneOff"
          remixicon="RiCloseCircleLine"
        />
      </Button>
    </div>
  );
}

export { HangUpButton };
