"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";

const SETTINGS = [
  {
    id: "search",
    name: "Show profile in search",
    description: "People outside your team can find you by name.",
    value: true,
    delay: 400,
  },
  {
    id: "receipts",
    name: "Read receipts",
    description: "Others see when you have read their messages.",
    value: false,
    delay: 1200,
  },
  {
    id: "activity",
    name: "Activity status",
    description: "Show a dot when you are active.",
    value: true,
    delay: 800,
  },
];

type Value = boolean | "loading" | "retrying" | "failed";

// A stand-in fetch: activity status fails its first load, so the retry path shows.
function loadSetting(id: string, attempt: number) {
  const setting = SETTINGS.find((s) => s.id === id)!;

  return new Promise<boolean>((resolve, reject) =>
    setTimeout(
      () =>
        id === "activity" && attempt === 1
          ? reject(new Error("Couldn't load"))
          : resolve(setting.value),
      setting.delay,
    ),
  );
}

// Until a value arrives there is no switch to show, only its shape: an off switch
// would claim a value nobody knows yet, and a failed load says so instead.
function SettingValueLoading() {
  const id = React.useId();
  const [values, setValues] = React.useState<Record<string, Value>>(() =>
    Object.fromEntries(SETTINGS.map((s) => [s.id, "loading"])),
  );
  const attempts = React.useRef<Record<string, number>>({});
  const switches = React.useRef<Record<string, HTMLElement | null>>({});
  const refocus = React.useRef<string | null>(null);

  const load = React.useCallback(
    async (key: string, live: () => boolean = () => true) => {
      const attempt = (attempts.current[key] ?? 0) + 1;
      attempts.current[key] = attempt;
      setValues((current) => ({
        ...current,
        [key]: attempt > 1 ? "retrying" : "loading",
      }));
      try {
        const value = await loadSetting(key, attempt);
        if (live()) setValues((current) => ({ ...current, [key]: value }));
      } catch {
        if (live()) setValues((current) => ({ ...current, [key]: "failed" }));
      }
    },
    [],
  );

  // A second mount run (StrictMode) starts the count again and drops the first run's answers.
  React.useEffect(() => {
    let live = true;
    attempts.current = {};
    for (const setting of SETTINGS) void load(setting.id, () => live);
    return () => {
      live = false;
    };
  }, [load]);

  // Retry is disabled while it works, then focus goes to the switch it brought back.
  React.useEffect(() => {
    const key = refocus.current;
    if (key && typeof values[key] === "boolean") {
      refocus.current = null;
      switches.current[key]?.focus();
    }
  }, [values]);

  return (
    <FieldSet className="w-full max-w-sm">
      <FieldLegend variant="label">Privacy</FieldLegend>
      <FieldGroup>
        {SETTINGS.map((setting) => {
          const value = values[setting.id]!;
          const switchId = `${id}-${setting.id}`;
          if (typeof value === "boolean") {
            return (
              <Field key={setting.id} orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor={switchId}>{setting.name}</FieldLabel>
                  <FieldDescription id={`${switchId}-description`}>
                    {setting.description}
                  </FieldDescription>
                </FieldContent>
                <Switch
                  id={switchId}
                  ref={(element) => {
                    switches.current[setting.id] = element;
                  }}
                  aria-describedby={`${switchId}-description`}
                  checked={value}
                  onCheckedChange={(checked) =>
                    setValues((current) => ({
                      ...current,
                      [setting.id]: checked,
                    }))
                  }
                />
              </Field>
            );
          }
          return (
            <Field
              key={setting.id}
              orientation="horizontal"
              aria-busy={value !== "failed"}
            >
              <FieldContent>
                <FieldTitle id={`${switchId}-title`}>{setting.name}</FieldTitle>
                {value === "failed" ? (
                  <FieldError>Couldn&apos;t load this setting.</FieldError>
                ) : (
                  <FieldDescription>Loading…</FieldDescription>
                )}
              </FieldContent>
              {value === "loading" ? (
                <Skeleton
                  aria-hidden="true"
                  className="h-4.5 w-8 rounded-full"
                />
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={value === "retrying"}
                  aria-describedby={`${switchId}-title`}
                  onClick={() => {
                    refocus.current = setting.id;
                    void load(setting.id);
                  }}
                >
                  {value === "retrying" ? "Retrying…" : "Retry"}
                </Button>
              )}
            </Field>
          );
        })}
      </FieldGroup>
    </FieldSet>
  );
}

export { SettingValueLoading };
