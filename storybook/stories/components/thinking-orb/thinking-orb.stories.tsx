import type { Meta, StoryObj } from "@storybook/react-vite";

import { Badge } from "@/components/ui/badge";
import { ThinkingOrb } from "@/components/cilo/thinking-orb/thinking-orb";
import type { ThinkingOrbState } from "@/components/cilo/thinking-orb/thinking-orb";
import { THINKING_ORB_STATES } from "@/components/cilo/thinking-orb/thinking-orb-frames";

const WORDS: Record<ThinkingOrbState, string> = {
  thinking: "Thinking",
  planning: "Planning",
  searching: "Searching",
  reading: "Reading",
  working: "Working",
  writing: "Writing",
  saving: "Saving",
  listening: "Listening",
  waiting: "Waiting",
  done: "Done",
  failed: "Failed",
  asking: "Needs your answer",
};

const ENDINGS: ThinkingOrbState[] = ["done", "failed", "asking"];

// In a Badge: it sizes and spaces the orb as it does shadcn's Spinner.
const TAGS = [
  { variant: "default", state: "reading" },
  { variant: "secondary", state: "writing" },
  { variant: "outline", state: "working" },
] as const;

function States() {
  return (
    <ul className="flex flex-col gap-4">
      {THINKING_ORB_STATES.map((state) => (
        <li key={state} className="flex items-center gap-4">
          <ThinkingOrb state={state} className="size-5" />
          <ThinkingOrb state={state} detail="full" className="size-16" />
          <span className="text-sm">{WORDS[state]}</span>
        </li>
      ))}
    </ul>
  );
}

function InABadge() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      {TAGS.map(({ variant, state }) => (
        <Badge key={variant} variant={variant}>
          <ThinkingOrb state={state} data-icon="inline-start" />
          {WORDS[state]}
        </Badge>
      ))}
    </div>
  );
}

// The ink is the text colour: a muted orb, and endings re-inked by their exact data-state.
function Tinted() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 text-sm">
        <ThinkingOrb state="reading" className="text-muted-foreground" />
        Reading the brief
      </div>
      <ul className="flex flex-wrap items-center gap-6">
        {ENDINGS.map((state) => (
          <li key={state} className="flex items-center gap-2 text-sm">
            <ThinkingOrb
              state={state}
              detail="full"
              className="size-10 data-[state=asking]:text-warning data-[state=done]:text-success data-[state=failed]:text-destructive"
            />
            {WORDS[state]}
          </li>
        ))}
      </ul>
    </div>
  );
}

// play off holds each state's resting frame, as reduced motion and the server do.
function Still() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {THINKING_ORB_STATES.map((state) => (
        <ThinkingOrb
          key={state}
          state={state}
          detail="full"
          play={false}
          label={WORDS[state]}
          className="size-16"
        />
      ))}
    </div>
  );
}

// With no words beside it, a label makes the orb an image screen readers name.
function Labelled() {
  return <ThinkingOrb state="working" label="Agent working" />;
}

const meta: Meta = {
  title: "Components/Thinking Orb/Core",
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

export const Default: Story = { render: () => <ThinkingOrb /> };

export const StatesStory: Story = { name: "States", render: () => <States /> };

export const InABadgeStory: Story = {
  name: "In a Badge",
  render: () => <InABadge />,
};

export const TintedStory: Story = { name: "Tinted", render: () => <Tinted /> };

export const StillStory: Story = { name: "Still", render: () => <Still /> };

export const LabelledStory: Story = {
  name: "Labelled",
  render: () => <Labelled />,
};
