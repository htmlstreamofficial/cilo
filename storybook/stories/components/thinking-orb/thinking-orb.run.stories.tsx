import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ThinkingOrb } from "@/components/cilo/thinking-orb/thinking-orb";
import type { ThinkingOrbState } from "@/components/cilo/thinking-orb/thinking-orb";

const WORDS: Record<ThinkingOrbState, string> = {
  thinking: "Thinking it over",
  planning: "Planning the steps",
  searching: "Searching the notes",
  reading: "Reading the brief",
  writing: "Writing a reply",
  saving: "Saving to memory",
  listening: "Listening",
  waiting: "Standing by",
  working: "Working on the draft",
  asking: "Needs your answer",
  done: "Done",
  failed: "Failed",
};

const STEPS: { state: ThinkingOrbState; action: string }[] = [
  { state: "reading", action: "Read" },
  { state: "writing", action: "Write" },
  { state: "done", action: "Finish" },
  { state: "failed", action: "Fail" },
  { state: "asking", action: "Ask" },
  { state: "working", action: "Retry" },
];

// The orb is decorative: the status line beside it says the state, once, to screen readers.
function Run() {
  const [state, setState] = React.useState<ThinkingOrbState>("working");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Badge variant="secondary">
          <ThinkingOrb state={state} data-icon="inline-start" />
          Agent
        </Badge>
        <p role="status" className="text-sm text-muted-foreground">
          {WORDS[state]}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        {STEPS.map((step) => (
          <Button
            key={step.state}
            variant="outline"
            size="sm"
            onClick={() => setState(step.state)}
          >
            {step.action}
          </Button>
        ))}
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Thinking Orb/Core/Run",
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: Story = { render: () => <Run /> };
