"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

function subscribe() {
  return () => {};
}

function useApplePlatform() {
  return React.useSyncExternalStore(
    subscribe,
    () => {
      const nav = navigator as Navigator & {
        userAgentData?: { platform?: string };
      };

      return /Mac|iPhone|iPad/i.test(
        nav.userAgentData?.platform ?? nav.platform,
      );
    },
    () => false,
  );
}

const COMMANDS = [
  { label: "Save", code: "KeyS", alt: false, cap: "S", done: "Draft saved" },
  {
    label: "Comment",
    code: "KeyM",
    alt: true,
    cap: "M",
    done: "Comment added",
  },
  { label: "Publish", code: "Enter", alt: false, cap: "⏎", done: "Published" },
];

// Keycaps leave on a touch screen or in a narrow container; each button keeps its
// name, its action and its aria-keyshortcuts, so nothing else moves.
function KbdHintsStepAside() {
  const [status, setStatus] = React.useState("");
  const apple = useApplePlatform();

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.shiftKey) return;
      if (!(apple ? event.metaKey : event.ctrlKey)) return;
      const command = COMMANDS.find(
        ({ code, alt }) => event.code === code && event.altKey === alt,
      );
      if (!command) return;

      event.preventDefault();
      setStatus(command.done);
    }
    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [apple]);

  return (
    <div className="@container flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        {COMMANDS.map(({ label, code, alt, cap, done }) => (
          <Button
            key={label}
            variant="outline"
            aria-keyshortcuts={[
              apple ? "Meta" : "Control",
              alt && "Alt",
              code === "Enter" ? "Enter" : cap,
            ]
              .filter(Boolean)
              .join("+")}
            onClick={() => setStatus(done)}
          >
            {label}
            <KbdGroup
              aria-hidden="true"
              data-icon="inline-end"
              className="pointer-coarse:hidden @max-sm:hidden"
            >
              <Kbd>{apple ? "⌘" : "Ctrl"}</Kbd>
              {alt && <Kbd>{apple ? "⌥" : "Alt"}</Kbd>}
              <Kbd>{cap}</Kbd>
            </KbdGroup>
          </Button>
        ))}
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { KbdHintsStepAside };
