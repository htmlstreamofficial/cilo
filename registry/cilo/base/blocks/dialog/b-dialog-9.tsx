"use client";

import * as React from "react";

import { IconPlaceholder } from "@/lib/icon-placeholder";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type Preset = { label: string; when: Date };

const formatter = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

function dateValue(date: Date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function daysFrom(now: Date, days: number) {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + days, 9);
}

// "Next Monday" skips a week when it would be tomorrow, so no two presets match.
function presetsFrom(now: Date): Preset[] {
  const toMonday = (8 - now.getDay()) % 7 || 7;

  return [
    { label: "In 3 hours", when: new Date(now.getTime() + 3 * 3600_000) },
    { label: "Tomorrow morning", when: daysFrom(now, 1) },
    {
      label: "Next Monday",
      when: daysFrom(now, toMonday === 1 ? 8 : toMonday),
    },
  ];
}

// One title whose text follows the view keeps the dialog's name; focus moves to it
// on Custom… and back to Custom… on Back, while Escape closes from either view.
function TwoViewDialog() {
  const id = React.useId();
  const [open, setOpen] = React.useState(false);
  const [view, setView] = React.useState<"presets" | "custom">("presets");
  const [presets, setPresets] = React.useState<Preset[]>([]);
  const [today, setToday] = React.useState("");
  const [date, setDate] = React.useState("");
  const [time, setTime] = React.useState("09:00");
  const [error, setError] = React.useState("");
  const [status, setStatus] = React.useState("");
  const titleRef = React.useRef<HTMLHeadingElement>(null);
  const customRef = React.useRef<HTMLButtonElement>(null);
  const timeRef = React.useRef<HTMLInputElement>(null);
  const switched = React.useRef(false);

  React.useLayoutEffect(() => {
    if (!switched.current) return;
    switched.current = false;
    (view === "custom" ? titleRef : customRef).current?.focus();
  }, [view]);

  // Times are read when the dialog opens, so nothing time-dependent is server-rendered.
  const changeOpen = (next: boolean) => {
    if (next) {
      const now = new Date();
      setPresets(presetsFrom(now));
      setToday(dateValue(now));
      setDate(dateValue(daysFrom(now, 1)));
      setTime("09:00");
      setError("");
      setView("presets");
    }
    setOpen(next);
  };

  const switchTo = (next: "presets" | "custom") => {
    switched.current = true;
    setView(next);
  };

  const snooze = (when: Date) => {
    setStatus(`Snoozed until ${formatter.format(when)}.`);
    setOpen(false);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const when = new Date(`${date}T${time}`);
    if (when.getTime() > Date.now()) {
      snooze(when);
      return;
    }
    setError("Pick a date and time later than now.");
    timeRef.current?.focus();
  };

  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex items-center justify-between gap-3 rounded-lg border p-3">
        <p className="text-sm">Low stock: Merino crew socks — 6 left</p>
        <Dialog open={open} onOpenChange={changeOpen}>
          <DialogTrigger render={<Button variant="outline" size="sm" />}>
            Snooze…
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle ref={titleRef} tabIndex={-1}>
                {view === "presets" ? "Snooze alert" : "Custom snooze"}
              </DialogTitle>
              <DialogDescription>
                {view === "presets"
                  ? "Hide this alert until…"
                  : "The alert comes back at the date and time you pick."}
              </DialogDescription>
            </DialogHeader>
            {view === "presets" ? (
              <ul className="flex flex-col gap-1">
                {presets.map((preset) => (
                  <li key={preset.label}>
                    <Button
                      variant="ghost"
                      className="w-full justify-between font-normal"
                      onClick={() => snooze(preset.when)}
                    >
                      {preset.label}
                      <span className="text-muted-foreground">
                        {formatter.format(preset.when)}
                      </span>
                    </Button>
                  </li>
                ))}
                <li>
                  <Button
                    ref={customRef}
                    variant="ghost"
                    className="w-full justify-between font-normal"
                    onClick={() => switchTo("custom")}
                  >
                    Custom…
                    <IconPlaceholder
                      lucide="ChevronRightIcon"
                      hugeicons="ArrowRight01Icon"
                      phosphor="CaretRightIcon"
                      tabler="IconChevronRight"
                      remixicon="RiArrowRightSLine"
                      data-icon="inline-end"
                    />
                  </Button>
                </li>
              </ul>
            ) : (
              <form onSubmit={submit} className="contents">
                <FieldGroup className="grid grid-cols-2">
                  <Field>
                    <FieldLabel htmlFor={`${id}-date`}>Date</FieldLabel>
                    <Input
                      id={`${id}-date`}
                      type="date"
                      min={today}
                      value={date}
                      onChange={(event) => {
                        setDate(event.target.value);
                        setError("");
                      }}
                      required
                    />
                  </Field>
                  <Field data-invalid={!!error}>
                    <FieldLabel htmlFor={`${id}-time`}>Time</FieldLabel>
                    <Input
                      ref={timeRef}
                      id={`${id}-time`}
                      type="time"
                      value={time}
                      onChange={(event) => {
                        setTime(event.target.value);
                        setError("");
                      }}
                      required
                      aria-invalid={!!error}
                      aria-describedby={error ? `${id}-error` : undefined}
                    />
                    <FieldError id={`${id}-error`}>{error}</FieldError>
                  </Field>
                </FieldGroup>
                <DialogFooter>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => switchTo("presets")}
                  >
                    <IconPlaceholder
                      lucide="ChevronLeftIcon"
                      hugeicons="ArrowLeft01Icon"
                      phosphor="CaretLeftIcon"
                      tabler="IconChevronLeft"
                      remixicon="RiArrowLeftSLine"
                      data-icon="inline-start"
                    />
                    Back
                  </Button>
                  <Button type="submit">Snooze</Button>
                </DialogFooter>
              </form>
            )}
          </DialogContent>
        </Dialog>
      </div>
      <p role="status" className="text-sm text-muted-foreground">
        {status}
      </p>
    </div>
  );
}

export { TwoViewDialog };
