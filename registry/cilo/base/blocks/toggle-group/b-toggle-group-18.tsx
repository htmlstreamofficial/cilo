"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { cn } from "@/lib/utils";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type CarKey = {
  value: string;
  name: string;
  // The key's word and glyph at rest, and once it is pressed.
  rest: string;
  pressed: string;
  glyph: React.ReactNode;
  pressedGlyph?: React.ReactNode;
  // A pressed state the car should not be left in: unlocked doors.
  warn?: boolean;
};

// A car from the side with its front lid up; no icon library draws one.
function FrunkGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      <path d="M8.5 11.5 4.5 7.5" />
      <path d="M8.5 11.5h-4a1.5 1.5 0 0 0-1.5 1.5v2.5a1 1 0 0 0 1 1h1" />
      <path d="M8.5 11.5 11 8.5h5.5l3 3h.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1" />
      <path d="M9 16.5h6" />
      <circle cx="7" cy="16.5" r="1.75" />
      <circle cx="17" cy="16.5" r="1.75" />
    </svg>
  );
}

// The same car with its boot lid up.
function TrunkGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5"
    >
      <path d="M17 11.5 20 7.5" />
      <path d="M17 11.5h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1" />
      <path d="M17 11.5 14 8.5H8.5l-3 3H4a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h1" />
      <path d="M9 16.5h6" />
      <circle cx="7" cy="16.5" r="1.75" />
      <circle cx="17" cy="16.5" r="1.75" />
    </svg>
  );
}

const KEYS: CarKey[] = [
  {
    value: "doors",
    name: "Doors",
    rest: "Locked",
    pressed: "Unlocked",
    glyph: (
      <IconPlaceholder
        lucide="LockIcon"
        hugeicons="LockIcon"
        phosphor="LockIcon"
        tabler="IconLock"
        remixicon="RiLockLine"
        className="size-5"
      />
    ),
    pressedGlyph: (
      <IconPlaceholder
        lucide="LockOpenIcon"
        hugeicons="LockOpenIcon"
        phosphor="LockOpenIcon"
        tabler="IconLockOpen"
        remixicon="RiLockUnlockLine"
        className="size-5"
      />
    ),
    warn: true,
  },
  {
    value: "climate",
    name: "Climate",
    rest: "Off",
    pressed: "To 70°",
    glyph: (
      <IconPlaceholder
        lucide="SnowflakeIcon"
        hugeicons="SnowflakeIcon"
        phosphor="SnowflakeIcon"
        tabler="IconSnowflake"
        remixicon="RiSnowflakeLine"
        className="size-5"
      />
    ),
    pressedGlyph: (
      <IconPlaceholder
        lucide="ThermometerSunIcon"
        hugeicons="ThermometerSunIcon"
        phosphor="ThermometerHotIcon"
        tabler="IconTemperatureSun"
        remixicon="RiTempHotLine"
        className="size-5"
      />
    ),
  },
  {
    value: "charge",
    name: "Charge",
    rest: "At 12 AM",
    pressed: "Now, 42¢",
    glyph: (
      <IconPlaceholder
        lucide="PlugZapIcon"
        hugeicons="PlugZapIcon"
        phosphor="PlugChargingIcon"
        tabler="IconPlugConnected"
        remixicon="RiChargingPile2Line"
        className="size-5"
      />
    ),
  },
  {
    value: "frunk",
    name: "Frunk",
    rest: "Shut",
    pressed: "Open",
    glyph: <FrunkGlyph />,
  },
  {
    value: "trunk",
    name: "Trunk",
    rest: "Shut",
    pressed: "Open",
    glyph: <TrunkGlyph />,
  },
];

// Equal tiles, each pressed while its part is changed from how the car was left;
// the tile is named by its part and described by the state word the press swaps.
function CarKeyTiles() {
  const id = React.useId();
  const [pressed, setPressed] = React.useState<string[]>([]);

  return (
    <ToggleGroup
      variant="outline"
      multiple
      value={pressed}
      onValueChange={setPressed}
      aria-label="Dove's keys"
      className="grid w-full max-w-md grid-cols-3 items-stretch sm:grid-cols-5"
    >
      {KEYS.map((key) => {
        const on = pressed.includes(key.value);

        return (
          <ToggleGroupItem
            key={key.value}
            value={key.value}
            aria-labelledby={`${id}-${key.value}-name`}
            aria-describedby={`${id}-${key.value}-state`}
            className="h-auto min-h-23 min-w-0 flex-col items-stretch justify-start text-start"
          >
            <span
              className={cn(
                "flex flex-1 flex-col justify-between gap-3 py-3",
                on && key.warn && "text-warning",
              )}
            >
              {(on && key.pressedGlyph) || key.glyph}
              <span className="flex flex-col gap-0.5">
                <span id={`${id}-${key.value}-name`} className="truncate">
                  {key.name}
                </span>
                <span
                  id={`${id}-${key.value}-state`}
                  className={cn(
                    "truncate text-xs font-normal",
                    !on && "text-muted-foreground",
                  )}
                >
                  {on ? key.pressed : key.rest}
                </span>
              </span>
            </span>
          </ToggleGroupItem>
        );
      })}
    </ToggleGroup>
  );
}

export { CarKeyTiles };
