"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

// shadcn's site hook use-copy-to-clipboard is not a registry item; the same
// copy-then-check state lives here.
function InputGroupButtonExample() {
  const [isCopied, setIsCopied] = React.useState(false);

  function copyToClipboard(text: string) {
    navigator.clipboard.writeText(text).then(
      () => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      },
      () => setIsCopied(false),
    );
  }
  const [isFavorite, setIsFavorite] = React.useState(false);

  return (
    <div className="grid w-full max-w-sm gap-6">
      <InputGroup>
        <InputGroupInput placeholder="https://x.com/shadcn" readOnly />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Copy"
            title="Copy"
            size="icon-xs"
            onClick={() => {
              copyToClipboard("https://x.com/shadcn");
            }}
          >
            {isCopied ? (
              <IconPlaceholder
                lucide="CheckIcon"
                hugeicons="Tick02Icon"
                phosphor="CheckIcon"
                tabler="IconCheck"
                remixicon="RiCheckLine"
              />
            ) : (
              <IconPlaceholder
                lucide="CopyIcon"
                hugeicons="CopyIcon"
                phosphor="CopyIcon"
                tabler="IconCopy"
                remixicon="RiFileCopyLine"
              />
            )}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup className="[--radius:9999px]">
        <Popover>
          <InputGroupAddon>
            <PopoverTrigger
              render={<InputGroupButton variant="secondary" size="icon-xs" />}
            >
              <IconPlaceholder
                lucide="InfoIcon"
                hugeicons="InformationCircleIcon"
                phosphor="InfoIcon"
                tabler="IconInfoCircle"
                remixicon="RiInformationLine"
              />
            </PopoverTrigger>
          </InputGroupAddon>
          <PopoverContent
            align="start"
            className="flex flex-col gap-1 rounded-xl text-sm"
          >
            <p className="font-medium">Your connection is not secure.</p>
            <p>You should not enter any sensitive information on this site.</p>
          </PopoverContent>
        </Popover>
        <InputGroupAddon className="pl-1.5 text-muted-foreground">
          https://
        </InputGroupAddon>
        <InputGroupInput id="input-secure-19" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            onClick={() => setIsFavorite(!isFavorite)}
            size="icon-xs"
          >
            <IconPlaceholder
              lucide="StarIcon"
              hugeicons="StarIcon"
              phosphor="StarIcon"
              tabler="IconStar"
              remixicon="RiStarLine"
              data-favorite={isFavorite}
              className="data-[favorite=true]:fill-blue-600 data-[favorite=true]:stroke-blue-600"
            />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Type to search..." />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  );
}

export { InputGroupButtonExample };
