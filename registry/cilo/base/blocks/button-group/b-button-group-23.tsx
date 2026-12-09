"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import { ButtonGroup, ButtonGroupText } from "@/components/ui/button-group";
import { Separator } from "@/components/ui/separator";

// Times are minutes after midnight; the car leaves at 7:45 and goes 341 miles when full.
const LEAVES = 7 * 60 + 45;
const FULL_RANGE = 341;

function clock(minutes: number) {
  const hour = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, "0");

  return `${hour % 12 || 12}:${rest} ${hour < 12 ? "AM" : "PM"}`;
}

type Setting = {
  id: string;
  name: string;
  value: number;
  min: number;
  max: number;
  step: number;
  shown: (value: number) => string;
  note: (value: number) => string;
};

const SETTINGS: Setting[] = [
  {
    id: "ready",
    name: "Ready by",
    value: 7 * 60 + 30,
    min: 5 * 60,
    max: LEAVES,
    step: 15,
    shown: clock,
    note: () => "You leave at 7:45 AM.",
  },
  {
    id: "limit",
    name: "Charge Dove to",
    value: 80,
    min: 50,
    max: 100,
    step: 5,
    shown: (value) => `${value}%`,
    note: (value) => `${Math.round((value / 100) * FULL_RANGE)} miles`,
  },
  {
    id: "reserve",
    name: "The battery keeps",
    value: 20,
    min: 10,
    max: 40,
    step: 5,
    shown: (value) => `${value}%`,
    note: () => "For a power cut.",
  },
];

// Each setting is a joined minus / value / plus dial: the value names the group and is
// announced politely, and a button at its bound is disabled.
function NightSettingsSteppers() {
  const [values, setValues] = React.useState<Record<string, number>>(() =>
    Object.fromEntries(SETTINGS.map((setting) => [setting.id, setting.value])),
  );

  function step(setting: Setting, by: number) {
    setValues((current) => {
      const value = (current[setting.id] ?? setting.value) + by * setting.step;

      return {
        ...current,
        [setting.id]: Math.min(setting.max, Math.max(setting.min, value)),
      };
    });
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {SETTINGS.map((setting, index) => {
        const value = values[setting.id] ?? setting.value;
        const shown = setting.shown(value);

        return (
          <React.Fragment key={setting.id}>
            {index > 0 && <Separator />}
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 flex-col">
                <span className="text-sm font-medium">{setting.name}</span>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {setting.note(value)}
                </span>
              </div>
              <ButtonGroup aria-label={`${setting.name}, ${shown}`}>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`Less: ${setting.name}`}
                  disabled={value <= setting.min}
                  onClick={() => step(setting, -1)}
                >
                  <IconPlaceholder
                    lucide="MinusIcon"
                    hugeicons="MinusSignIcon"
                    phosphor="MinusIcon"
                    tabler="IconMinus"
                    remixicon="RiSubtractLine"
                  />
                </Button>
                <ButtonGroupText
                  aria-live="polite"
                  className="min-w-19 justify-center"
                >
                  <span className="tabular-nums">{shown}</span>
                </ButtonGroupText>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label={`More: ${setting.name}`}
                  disabled={value >= setting.max}
                  onClick={() => step(setting, 1)}
                >
                  <IconPlaceholder
                    lucide="PlusIcon"
                    hugeicons="PlusSignIcon"
                    phosphor="PlusIcon"
                    tabler="IconPlus"
                    remixicon="RiAddLine"
                  />
                </Button>
              </ButtonGroup>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export { NightSettingsSteppers };
