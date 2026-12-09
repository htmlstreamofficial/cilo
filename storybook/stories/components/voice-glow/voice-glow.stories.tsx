import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroup, InputGroupTextarea } from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Beam } from "@/components/ui/cilo/beam/beam";
import type { BeamPaint } from "@/components/ui/cilo/beam/beam";
import { VoiceGlow } from "@/components/ui/cilo/voice-glow/voice-glow";
import type { VoiceGlowState } from "@/components/ui/cilo/voice-glow/voice-glow";

const STATES: { value: VoiceGlowState; label: string }[] = [
  { value: "rest", label: "Rest" },
  { value: "listen", label: "Listen" },
  { value: "think", label: "Think" },
  { value: "speak", label: "Speak" },
];
const PAINTS: BeamPaint[] = ["halo", "aurora", "ember", "mint"];

// A chat field the glow rises in: positioned and isolated, the glow under the words.
function Field({
  state,
  paint,
  reach,
}: {
  state: VoiceGlowState;
  paint?: BeamPaint;
  reach?: number;
}) {
  return (
    <InputGroup className="relative isolate">
      <Beam edge="border" paint={paint} active={state === "listen"} />
      <VoiceGlow state={state} paint={paint} reach={reach} className="-z-10" />
      <InputGroupTextarea
        aria-label="Message"
        placeholder="Message"
        defaultValue="Can you move tomorrow's stand-up to 10:00?"
      />
    </InputGroup>
  );
}

function States() {
  const [state, setState] = React.useState<VoiceGlowState>("listen");

  return (
    <div className="flex flex-col gap-4">
      <ToggleGroup
        aria-label="State"
        variant="outline"
        value={[state]}
        onValueChange={(value) => {
          const next = value[0] as VoiceGlowState | undefined;
          if (next) setState(next);
        }}
      >
        {STATES.map(({ value, label }) => (
          <ToggleGroupItem key={value} value={value}>
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <Field state={state} />
    </div>
  );
}

function Paints() {
  return (
    <div className="flex flex-col gap-4">
      {PAINTS.map((paint) => (
        <Field key={paint} state="listen" paint={paint} />
      ))}
    </div>
  );
}

// A level read each frame: here a slow swell standing in for a microphone's analyser.
function Level() {
  const start = React.useRef(0);

  return (
    <InputGroup className="relative isolate">
      <VoiceGlow
        state="listen"
        level={() => {
          start.current ||= performance.now();

          return (
            0.5 + 0.5 * Math.sin((performance.now() - start.current) / 600)
          );
        }}
        className="-z-10"
      />
      <InputGroupTextarea aria-label="Message" placeholder="Listening" />
    </InputGroup>
  );
}

const meta: Meta = {
  title: "Components/Voice Glow/Core",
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

export const Default: Story = { render: () => <States /> };

export const PaintsStory: Story = { name: "Paints", render: () => <Paints /> };

export const LevelStory: Story = { name: "Level", render: () => <Level /> };

// reach sets how far up the box the loudest voice gets: a low band for a call's field.
export const ReachStory: Story = {
  name: "Reach",
  render: () => <Field state="speak" reach={0.36} />,
};

// play={false} holds one frame of a state, as reduced motion does.
export const HeldStory: Story = {
  name: "Held",
  render: () => (
    <InputGroup className="relative isolate">
      <VoiceGlow state="listen" play={false} className="-z-10" />
      <InputGroupTextarea aria-label="Message" placeholder="Message" />
    </InputGroup>
  ),
};
