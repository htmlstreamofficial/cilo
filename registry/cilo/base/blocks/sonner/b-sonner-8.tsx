"use client";

import * as React from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

const UPDATE_ID = "app-update";

// The toast closes or swaps its action under the focused button; land on the page control.
function focusFromToast(target: HTMLElement | null) {
  const active = document.activeElement;
  if (
    !active ||
    active === document.body ||
    active.closest("[data-sonner-toaster]")
  ) {
    target?.focus();
  }
}

// The action stays relevant until used, so the notice has no timer but gets a close button.
function SonnerPersistentNotice() {
  const [version, setVersion] = React.useState("2.3");
  const trigger = React.useRef<HTMLButtonElement>(null);
  const upToDate = version === "2.4";

  function reload() {
    focusFromToast(trigger.current);
    setVersion("2.4");
    toast.dismiss(UPDATE_ID);
  }

  function notify() {
    toast("A new version is available", {
      id: UPDATE_ID,
      description: "Reload when you're ready. Your draft is saved first.",
      duration: Infinity,
      closeButton: true,
      action: { label: "Reload", onClick: reload },
    });
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          ref={trigger}
          variant="outline"
          disabled={upToDate}
          onClick={notify}
        >
          Show Update Notice
        </Button>
        <Button variant="ghost" disabled={upToDate} onClick={reload}>
          Reload
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Version {version}
        {upToDate ? " · up to date" : " · an update is ready"}
      </p>
    </div>
  );
}

export { SonnerPersistentNotice };
