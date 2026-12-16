import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ThinkingOrb } from "@/components/cilo/thinking-orb/thinking-orb";
import type { ThinkingOrbState } from "@/components/cilo/thinking-orb/thinking-orb";
import { IconPlaceholder } from "@/lib/icon-placeholder";

// The nine kinds of work, then the three endings, each with the words a status line says.
const WORK: { state: ThinkingOrbState; label: string; when: string }[] = [
  { state: "thinking", label: "Thinking", when: "Before any step" },
  { state: "planning", label: "Planning", when: "Ordering the tasks" },
  { state: "searching", label: "Searching", when: "Looking things up" },
  { state: "reading", label: "Reading", when: "Going through a source" },
  { state: "working", label: "Working", when: "Running a task" },
  { state: "writing", label: "Writing", when: "Composing text" },
  { state: "saving", label: "Saving", when: "Keeping a note" },
  { state: "listening", label: "Listening", when: "Taking in speech" },
  { state: "waiting", label: "Waiting", when: "Idle for now" },
];

const ENDINGS: { state: ThinkingOrbState; label: string; when: string }[] = [
  { state: "done", label: "Done", when: "Every step went through" },
  { state: "failed", label: "Failed", when: "Stopped on an error" },
  { state: "asking", label: "Asking", when: "Waits for a reply" },
];

// The inks: the accent and the foreground as the text colour, and two of the beam's paints as the
// orb's paint. Each orb reads the text colour by class.
type Ink = "accent" | "ink" | "halo" | "ember";

function paintOf(ink: Ink) {
  return ink === "halo" || ink === "ember" ? ink : undefined;
}

const CHOICES: { value: Ink; label: string }[] = [
  { value: "accent", label: "Accent" },
  { value: "ink", label: "Ink" },
  { value: "halo", label: "Halo" },
  { value: "ember", label: "Ember" },
];

// How long a pressed ending works before it lands again: the story's own time.
const WORKS = 1100;

// An ending wears the ink of what happened; a tick turns green only from the plain accent.
function Ending({
  state,
  label,
  when,
  play,
  ink,
}: (typeof ENDINGS)[number] & { play: boolean; ink: Ink }) {
  const [working, setWorking] = React.useState(false);
  React.useEffect(() => {
    if (!working) return;
    const lands = window.setTimeout(() => setWorking(false), WORKS);

    return () => window.clearTimeout(lands);
  }, [working]);
  const shown = working ? "working" : state;

  return (
    <li className="min-w-0">
      <button
        type="button"
        aria-label={`Play the ${label} ending`}
        onClick={() => setWorking(true)}
        className="flex w-full flex-col items-center gap-x-4 rounded-xl px-1 py-3 text-center outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring @2xl:flex-row @2xl:justify-center @2xl:px-3 @2xl:text-start"
      >
        <ThinkingOrb
          state={shown}
          detail="full"
          play={play}
          paint={paintOf(ink)}
          className="size-16 in-data-[ink=accent]:text-primary in-data-[ink=ink]:text-foreground data-[state=asking]:text-warning data-[state=failed]:text-destructive in-data-[ink=accent]:data-[state=done]:text-success"
        />
        <span className="mt-4 flex min-w-0 flex-col @2xl:mt-0">
          <span className="flex items-center justify-center gap-x-1.5 text-sm leading-5 font-medium @2xl:justify-start">
            <ThinkingOrb
              state={shown}
              play={play}
              paint={paintOf(ink)}
              className="size-5 in-data-[ink=accent]:text-primary in-data-[ink=ink]:text-foreground data-[state=asking]:text-warning data-[state=failed]:text-destructive in-data-[ink=accent]:data-[state=done]:text-success"
            />
            {label}
          </span>
          <span className="mt-0.5 text-xs leading-4.5 text-balance text-muted-foreground">
            {when}
          </span>
        </span>
      </button>
    </li>
  );
}

// Every state at 64 and 20 px, with a choice of four inks and one pause for all of them.
function States() {
  const [ink, setInk] = React.useState<Ink>("accent");
  const [play, setPlay] = React.useState(true);

  return (
    <Card className="w-full max-w-6xl">
      <CardContent data-ink={ink} className="@container">
        <div className="flex items-center justify-between gap-x-3">
          <ToggleGroup
            aria-label="Ink"
            variant="outline"
            size="sm"
            value={[ink]}
            onValueChange={(value) => {
              if (value[0]) setInk(value[0] as Ink);
            }}
          >
            {CHOICES.map(({ value, label }) => (
              <ToggleGroupItem key={value} value={value}>
                {label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label={play ? "Pause the orbs" : "Play the orbs"}
            aria-pressed={!play}
            onClick={() => setPlay(!play)}
          >
            {play ? (
              <IconPlaceholder
                lucide="PauseIcon"
                tabler="IconPlayerPause"
                hugeicons="PauseIcon"
                phosphor="PauseIcon"
                remixicon="RiPauseLine"
              />
            ) : (
              <IconPlaceholder
                lucide="PlayIcon"
                tabler="IconPlayerPlay"
                hugeicons="PlayIcon"
                phosphor="PlayIcon"
                remixicon="RiPlayLine"
              />
            )}
          </Button>
        </div>
        <ul className="mt-8 grid grid-cols-3 gap-x-3 gap-y-8 pb-2 @4xl:grid-cols-9">
          {WORK.map(({ state, label, when }) => (
            <li
              key={state}
              className="flex min-w-0 flex-col items-center text-center"
            >
              <ThinkingOrb
                state={state}
                detail="full"
                play={play}
                paint={paintOf(ink)}
                className="size-16 in-data-[ink=accent]:text-primary in-data-[ink=ink]:text-foreground"
              />
              <p className="mt-4 flex items-center gap-x-1.5 text-sm leading-5 font-medium">
                <ThinkingOrb
                  state={state}
                  play={play}
                  paint={paintOf(ink)}
                  className="size-5 in-data-[ink=accent]:text-primary in-data-[ink=ink]:text-foreground"
                />
                {label}
              </p>
              <p className="mt-0.5 text-xs leading-4.5 text-balance text-muted-foreground">
                {when}
              </p>
            </li>
          ))}
        </ul>
        <ul className="mt-6 grid grid-cols-3 gap-x-3 border-t pt-5">
          {ENDINGS.map((ending) => (
            <Ending key={ending.state} {...ending} play={play} ink={ink} />
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

const meta: Meta = {
  title: "Components/Thinking Orb/States",
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

export const StatesStory: Story = { name: "States", render: () => <States /> };
