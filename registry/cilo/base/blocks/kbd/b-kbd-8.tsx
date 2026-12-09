"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Kbd, KbdGroup } from "@/components/ui/kbd";

function subscribe() {
  return () => {};
}

// The server cannot know the platform, so it renders Ctrl and an Apple client
// switches to ⌘ after hydration — never both hints at once.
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

// Typing in another field keeps its own ⌘K / Ctrl+K, and a key someone else
// already handled is left alone.
function isEditable(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      target.matches("input, textarea, select, [role=textbox]"))
  );
}

function KbdSearchTrigger() {
  const [open, setOpen] = React.useState(false);
  const apple = useApplePlatform();

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || isEditable(event.target)) return;
      if (
        (event.key === "k" || event.key === "K") &&
        (event.metaKey || event.ctrlKey) &&
        !event.altKey
      ) {
        event.preventDefault();
        setOpen(true);
      }
    }
    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <Button
        variant="outline"
        className="w-64 justify-start font-normal"
        aria-keyshortcuts="Meta+K Control+K"
        onClick={() => setOpen(true)}
      >
        <IconPlaceholder
          data-icon="inline-start"
          lucide="SearchIcon"
          hugeicons="SearchIcon"
          phosphor="MagnifyingGlassIcon"
          tabler="IconSearch"
          remixicon="RiSearchLine"
        />
        <span className="text-muted-foreground">Search…</span>
        <KbdGroup className="ml-auto">
          {apple ? (
            <Kbd>
              <span aria-hidden="true">⌘</span>
              <span className="sr-only">Command</span>
            </Kbd>
          ) : (
            <Kbd>
              <span aria-hidden="true">Ctrl</span>
              <span className="sr-only">Control</span>
            </Kbd>
          )}
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command>
          <CommandInput placeholder="Type a command or search…" />
          <CommandList>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandGroup heading="Suggestions">
              <CommandItem onSelect={() => setOpen(false)}>
                Calendar
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                Search Emoji
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                Calculator
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}

export { KbdSearchTrigger };
