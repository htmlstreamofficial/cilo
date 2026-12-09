"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

function Chevron() {
  return (
    <IconPlaceholder
      lucide="ChevronDownIcon"
      hugeicons="ArrowDown01Icon"
      phosphor="CaretDownIcon"
      tabler="IconChevronDown"
      remixicon="RiArrowDownSLine"
      className="ms-auto transition-transform group-data-panel-open/button:rotate-180"
    />
  );
}

// The link opens every closed ancestor of its target before focusing it; the
// panels are hidden until found, so the browser's find in page opens them too.
function RevealOnLinkCollapsible() {
  const [advanced, setAdvanced] = React.useState(false);
  const [webhooks, setWebhooks] = React.useState(false);
  const target = React.useRef<HTMLDivElement>(null);
  const id = React.useId();

  function reveal(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setAdvanced(true);
    setWebhooks(true);
    requestAnimationFrame(() => {
      target.current?.scrollIntoView({ block: "nearest" });
      target.current?.focus();
    });
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <a
        href={`#${id}-signing-secret`}
        onClick={reveal}
        className="self-start text-sm underline underline-offset-4"
      >
        Where is my signing secret?
      </a>
      <Collapsible open={advanced} onOpenChange={setAdvanced}>
        <div className="rounded-lg border">
          <h3>
            <CollapsibleTrigger
              render={
                <Button variant="ghost" className="w-full justify-start" />
              }
            >
              Advanced
              <Chevron />
            </CollapsibleTrigger>
          </h3>
          <CollapsibleContent hiddenUntilFound>
            <div className="flex flex-col gap-2 px-2.5 pb-2.5 text-sm">
              <p className="text-muted-foreground">
                Settings most projects never change.
              </p>
              <Collapsible open={webhooks} onOpenChange={setWebhooks}>
                <h4>
                  <CollapsibleTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start"
                      />
                    }
                  >
                    Webhooks
                    <Chevron />
                  </CollapsibleTrigger>
                </h4>
                <CollapsibleContent hiddenUntilFound>
                  <div
                    ref={target}
                    id={`${id}-signing-secret`}
                    role="group"
                    aria-labelledby={`${id}-signing-secret-label`}
                    tabIndex={-1}
                    className="mt-1 flex flex-col gap-1 rounded-md p-2 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <span
                      id={`${id}-signing-secret-label`}
                      className="font-medium"
                    >
                      Signing secret
                    </span>
                    <code className="font-mono text-xs text-muted-foreground">
                      whsec_5f2c9e0a1b7d3f9a
                    </code>
                  </div>
                </CollapsibleContent>
              </Collapsible>
            </div>
          </CollapsibleContent>
        </div>
      </Collapsible>
    </div>
  );
}

export { RevealOnLinkCollapsible };
