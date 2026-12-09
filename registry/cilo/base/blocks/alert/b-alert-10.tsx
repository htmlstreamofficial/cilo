"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

// Optional guidance is a note, not an alert: it was there on load and is never
// announced. Hiding it states for how long and leaves a way to bring it back.
function DismissibleCallout() {
  const [hidden, setHidden] = React.useState(false);
  const dismissRef = React.useRef<HTMLButtonElement>(null);
  const showRef = React.useRef<HTMLButtonElement>(null);
  const toggled = React.useRef(false);

  // Each control replaces the other, so focus moves to the one that survives.
  React.useEffect(() => {
    if (!toggled.current) return;
    toggled.current = false;
    (hidden ? showRef : dismissRef).current?.focus();
  }, [hidden]);

  function toggle(next: boolean) {
    toggled.current = true;
    setHidden(next);
  }

  return (
    <section className="flex w-full max-w-md flex-col gap-3">
      <h2 className="font-medium">Invite your team</h2>
      {hidden ? (
        <p className="text-xs text-muted-foreground">
          Tip hidden on this page.{" "}
          <Button
            ref={showRef}
            variant="link"
            size="xs"
            onClick={() => toggle(false)}
          >
            Show tip
          </Button>
        </p>
      ) : (
        <Alert role="note">
          <IconPlaceholder
            lucide="InfoIcon"
            hugeicons="InformationCircleIcon"
            phosphor="InfoIcon"
            tabler="IconInfoCircle"
            remixicon="RiInformationLine"
          />
          <AlertTitle>Tip: paste a list</AlertTitle>
          <AlertDescription>
            Paste several addresses at once, separated by commas or new lines.
          </AlertDescription>
          <AlertAction>
            <Button
              ref={dismissRef}
              variant="ghost"
              size="icon-sm"
              aria-label="Dismiss tip"
              onClick={() => toggle(true)}
            >
              <IconPlaceholder
                lucide="XIcon"
                hugeicons="Cancel01Icon"
                phosphor="XIcon"
                tabler="IconX"
                remixicon="RiCloseLine"
              />
            </Button>
          </AlertAction>
        </Alert>
      )}
      <div className="flex gap-2">
        <Button variant="outline">Add people</Button>
        <Button variant="outline">Copy invite link</Button>
      </div>
    </section>
  );
}

export { DismissibleCallout };
