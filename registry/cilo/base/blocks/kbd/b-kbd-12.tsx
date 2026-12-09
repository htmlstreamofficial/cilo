"use client";

import * as React from "react";

import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

type Platform = "mac" | "pc";

function subscribe() {
  return () => {};
}

function useDetectedPlatform(): Platform {
  return React.useSyncExternalStore(
    subscribe,
    () => {
      const nav = navigator as Navigator & {
        userAgentData?: { platform?: string };
      };

      return /Mac|iPhone|iPad/i.test(
        nav.userAgentData?.platform ?? nav.platform,
      )
        ? "mac"
        : "pc";
    },
    () => "pc",
  );
}

const KEYS: Record<
  Platform,
  Record<string, { label: string; name: string }>
> = {
  mac: {
    mod: { label: "⌘", name: "Command" },
    shift: { label: "⇧", name: "Shift" },
  },
  pc: {
    mod: { label: "Ctrl", name: "Control" },
    shift: { label: "Shift", name: "Shift" },
  },
};

const SHORTCUTS = [
  { action: "Command palette", keys: ["mod", "shift", "P"] },
  { action: "Save", keys: ["mod", "S"] },
  { action: "Find in page", keys: ["mod", "F"] },
];

// The switch only changes how keys are written and spoken, for a remote or virtual
// keyboard the detection gets wrong; the bindings themselves stay as they are.
function KbdPlatformOverride() {
  const detected = useDetectedPlatform();
  const [chosen, setChosen] = React.useState<Platform | null>(null);
  const platform = chosen ?? detected;
  const labelId = React.useId();

  return (
    <div className="flex w-full max-w-sm flex-col gap-4 text-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id={labelId} className="text-muted-foreground">
          Keys shown for
        </span>
        <ToggleGroup
          variant="outline"
          size="sm"
          aria-labelledby={labelId}
          value={[platform]}
          onValueChange={(value) => {
            const next = value[0] as Platform | undefined;
            if (next) setChosen(next);
          }}
        >
          <ToggleGroupItem value="mac">Mac</ToggleGroupItem>
          <ToggleGroupItem value="pc">Windows &amp; Linux</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <dl className="flex flex-col gap-3">
        {SHORTCUTS.map(({ action, keys }) => (
          <div key={action} className="flex items-center justify-between gap-4">
            <dt>{action}</dt>
            <dd>
              <KbdGroup>
                {keys.map((key) => {
                  const named = KEYS[platform][key];

                  return named ? (
                    <Kbd key={key}>
                      <span aria-hidden="true">{named.label}</span>
                      <span className="sr-only">{named.name}</span>
                    </Kbd>
                  ) : (
                    <Kbd key={key}>{key}</Kbd>
                  );
                })}
              </KbdGroup>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export { KbdPlatformOverride };
