"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Spinner } from "@/components/ui/spinner";
import { Toggle } from "@/components/ui/toggle";

const ACTIVITY = "Importing 3 calendars from Outlook…";

const REDUCE = "(prefers-reduced-motion: reduce)";

// Until the person presses the toggle, the system's motion setting decides.
function useReducedMotion() {
  const [reduced, setReduced] = React.useState(false);

  React.useEffect(() => {
    const query = window.matchMedia(REDUCE);
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

// A long background job beside a usable page: stilling the icon changes
// neither the spoken words nor the job, which it never cancels.
function QuietMotionStatus() {
  const reduced = useReducedMotion();
  const [choice, setChoice] = React.useState<boolean | null>(null);
  const still = choice ?? reduced;

  return (
    <div className="flex w-full max-w-sm items-center gap-2 text-sm">
      {still ? (
        <IconPlaceholder
          lucide="Loader2Icon"
          tabler="IconLoader"
          hugeicons="Loading03Icon"
          phosphor="SpinnerIcon"
          remixicon="RiLoaderLine"
          aria-hidden
          className="size-4 shrink-0"
        />
      ) : (
        <Spinner aria-hidden />
      )}
      <span role="status" className="min-w-0 flex-1">
        {ACTIVITY}
      </span>
      <Toggle
        size="sm"
        pressed={still}
        onPressedChange={(pressed) => setChoice(pressed)}
      >
        Still icon
      </Toggle>
    </div>
  );
}

export { QuietMotionStatus };
