import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import { DirectionProvider } from "@/components/ui/direction";
import type { BeamPaint } from "@/components/ui/cilo/beam/beam";
import { VoiceWords } from "@/components/ui/cilo/voice-words/voice-words";

const ANSWER =
  "Your train leaves platform four at nine fifteen tonight, and the ride takes about two hours.";

const DICTATION =
  "Remind me to call the pharmacy tomorrow morning before they close for lunch";

const ARABIC = "يغادر قطارك من الرصيف الرابع في التاسعة والربع مساء الليلة";

const WORD_MS = 260;

const HEARD_MS = 420;

// Words still being made out when dictation is live: the newest ones stay unsure.
const UNSURE = 2;

function countWords(line: string) {
  return line.split(/\s+/).filter(Boolean).length;
}

// The voice reads a known line; a timer stands in for its word clock.
function Said({ paint }: { paint?: BeamPaint }) {
  const total = countWords(ANSWER);
  const [said, setSaid] = React.useState(0);
  const [take, setTake] = React.useState(0);

  React.useEffect(() => {
    if (said >= total) return;
    const id = window.setTimeout(() => setSaid(said + 1), WORD_MS);

    return () => window.clearTimeout(id);
  }, [said, total]);

  return (
    <div className="flex flex-col items-start gap-4">
      <p className="text-lg">
        <VoiceWords
          key={take}
          text={ANSWER}
          said={said}
          wordMs={WORD_MS}
          paint={paint}
        />
      </p>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setTake(take + 1);
            setSaid(0);
          }}
        >
          Replay
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {said >= total ? "Answered" : "Answering"}
        </p>
      </div>
    </div>
  );
}

// Dictation: words arrive as they are heard, and the last two are still a guess until the line ends.
function Heard() {
  const words = React.useMemo(() => DICTATION.split(" "), []);
  const [heard, setHeard] = React.useState(1);
  const [take, setTake] = React.useState(0);
  const done = heard >= words.length;

  React.useEffect(() => {
    if (done) return;
    const id = window.setTimeout(() => setHeard(heard + 1), HEARD_MS);

    return () => window.clearTimeout(id);
  }, [heard, done]);

  return (
    <div className="flex flex-col items-start gap-4">
      <p className="text-lg">
        <VoiceWords
          key={take}
          text={words.slice(0, heard).join(" ")}
          heard
          sure={done ? heard : Math.max(0, heard - UNSURE)}
        />
      </p>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setTake(take + 1);
            setHeard(1);
          }}
        >
          Again
        </Button>
        <p role="status" className="text-sm text-muted-foreground">
          {done ? "Done" : "Listening"}
        </p>
      </div>
    </div>
  );
}

function Still() {
  return (
    <p className="text-lg">
      <VoiceWords text={ANSWER} said={3} />
    </p>
  );
}

function RightToLeft() {
  return (
    <DirectionProvider direction="rtl">
      <p dir="rtl" className="text-lg">
        <VoiceWords text={ARABIC} said={4} />
      </p>
    </DirectionProvider>
  );
}

const meta: Meta = {
  title: "Components/Voice Words/Core",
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

export const SaidStory: Story = { name: "Said", render: () => <Said /> };

export const PaintedStory: Story = {
  name: "Said, in the halo paint",
  render: () => <Said paint="halo" />,
};

export const HeardStory: Story = { name: "Heard", render: () => <Heard /> };

export const StillStory: Story = { name: "Still", render: () => <Still /> };

export const RTL: Story = { render: () => <RightToLeft /> };
