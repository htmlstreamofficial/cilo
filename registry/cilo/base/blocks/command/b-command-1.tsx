"use client";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command";

function CommandDemo() {
  return (
    <Command className="max-w-sm rounded-lg border">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <IconPlaceholder
              lucide="CalendarIcon"
              hugeicons="Calendar01Icon"
              phosphor="CalendarIcon"
              tabler="IconCalendar"
              remixicon="RiCalendarLine"
            />
            <span>Calendar</span>
          </CommandItem>
          <CommandItem>
            <IconPlaceholder
              lucide="SmileIcon"
              hugeicons="SmileIcon"
              phosphor="SmileyIcon"
              tabler="IconMoodSmile"
              remixicon="RiEmotionLine"
            />
            <span>Search Emoji</span>
          </CommandItem>
          <CommandItem disabled>
            <IconPlaceholder
              lucide="CalculatorIcon"
              hugeicons="Calculator01Icon"
              phosphor="CalculatorIcon"
              tabler="IconCalculator"
              remixicon="RiCalculatorLine"
            />
            <span>Calculator</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>
            <IconPlaceholder
              lucide="UserIcon"
              hugeicons="UserIcon"
              phosphor="UserIcon"
              tabler="IconUser"
              remixicon="RiUserLine"
            />
            <span>Profile</span>
            <CommandShortcut>⌘P</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <IconPlaceholder
              lucide="CreditCardIcon"
              hugeicons="CreditCardIcon"
              phosphor="CreditCardIcon"
              tabler="IconCreditCard"
              remixicon="RiBankCardLine"
            />
            <span>Billing</span>
            <CommandShortcut>⌘B</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <IconPlaceholder
              lucide="SettingsIcon"
              hugeicons="SettingsIcon"
              phosphor="GearIcon"
              tabler="IconSettings"
              remixicon="RiSettingsLine"
            />
            <span>Settings</span>
            <CommandShortcut>⌘S</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

export { CommandDemo };
