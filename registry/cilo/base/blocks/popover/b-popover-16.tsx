"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";

const LINK = "https://acme.app/d/q4-budget-7f3a";

type Copy = "idle" | "copied" | "failed";

// Copy runs in place and keeps the popover open; a refused clipboard leaves the
// link selected to copy by hand. Only Done, Escape or an outside click close it.
function ShareLinkPopover() {
  const id = React.useId();
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [open, setOpen] = React.useState(false);
  const [copy, setCopy] = React.useState<Copy>("idle");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(LINK);
      setCopy("copied");
    } catch {
      setCopy("failed");
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setCopy("idle");
      }}
    >
      <PopoverTrigger render={<Button variant="outline" />}>
        <IconPlaceholder
          lucide="ShareIcon"
          hugeicons="ShareIcon"
          phosphor="ShareIcon"
          tabler="IconShare"
          remixicon="RiShareLine"
          data-icon="inline-start"
        />
        Share
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80">
        <PopoverHeader>
          <PopoverTitle>Share “Q4 budget”</PopoverTitle>
          <PopoverDescription>
            Anyone at Acme with the link can view.
          </PopoverDescription>
        </PopoverHeader>
        <Field>
          <FieldLabel htmlFor={`${id}-link`}>Link</FieldLabel>
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              id={`${id}-link`}
              readOnly
              value={LINK}
              onFocus={(event) => event.target.select()}
              className="min-w-0 flex-1"
            />
            <Button variant="outline" onClick={copyLink}>
              <IconPlaceholder
                lucide="CopyIcon"
                hugeicons="Copy01Icon"
                phosphor="CopyIcon"
                tabler="IconCopy"
                remixicon="RiFileCopyLine"
                data-icon="inline-start"
              />
              Copy
            </Button>
          </div>
        </Field>
        <div className="flex flex-wrap items-center gap-2">
          <p
            role="status"
            className={cn(
              "flex-1 text-sm",
              copy === "failed" ? "text-destructive" : "text-muted-foreground",
            )}
          >
            {copy === "copied"
              ? "Link copied."
              : copy === "failed"
                ? "Couldn't copy. The link is selected: copy it by hand."
                : ""}
          </p>
          <Button size="sm" onClick={() => setOpen(false)}>
            Done
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}

export { ShareLinkPopover };
