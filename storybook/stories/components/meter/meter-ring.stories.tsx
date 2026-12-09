import type { Meta, StoryObj } from "@storybook/react-vite";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconPlaceholder } from "@/lib/icon-placeholder";
import {
  MeterRing,
  MeterRingContent,
  MeterRingIndicator,
  MeterRingTrack,
  ProgressRing,
} from "@/components/ui/cilo/meter/meter-ring";

function Sizes() {
  return (
    <div className="flex items-end gap-6">
      <MeterRing value={62} size="sm" aria-label="Small" />
      <MeterRing value={62} aria-label="Default" />
      <MeterRing value={62} size="lg" aria-label="Large" />
    </div>
  );
}

// The words beside a ring are for the eye: the ring says the reading itself.
function Levels() {
  return (
    <div className="flex flex-col gap-3">
      {[60, 85, 95].map((value) => (
        <div key={value} className="flex items-center gap-2 text-sm">
          <MeterRing
            value={value}
            low={79}
            high={89}
            optimum={0}
            size="sm"
            aria-label="Context window"
          />
          <span aria-hidden className="tabular-nums">
            {value}% of the context window
          </span>
        </div>
      ))}
    </div>
  );
}

function States() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex items-center gap-2">
        <MeterRing value={null} aria-label="Context window" />
        <span aria-hidden>Unavailable</span>
      </div>
      <div className="flex items-center gap-2">
        <MeterRing value={125} locale="en-US" aria-label="Context window" />
        <span aria-hidden>125% · Above range</span>
      </div>
    </div>
  );
}

function Progress() {
  return (
    <div className="flex items-center gap-6 text-sm">
      <div className="flex items-center gap-2">
        <ProgressRing value={2} max={5} aria-label="Upload" />
        <span aria-hidden>2 of 5 files</span>
      </div>
      <div className="flex items-center gap-2">
        <ProgressRing value={null} aria-label="Sync" />
        <span aria-hidden>Syncing</span>
      </div>
      <div className="flex items-center gap-2">
        <ProgressRing value={5} max={5} aria-label="Upload" />
        <span aria-hidden>Done</span>
      </div>
    </div>
  );
}

function CentreIcon() {
  return (
    <ProgressRing value={40} size="lg" aria-label="Download">
      <MeterRingTrack />
      <MeterRingIndicator />
      <MeterRingContent>
        <IconPlaceholder
          lucide="ArrowDownIcon"
          tabler="IconArrowDown"
          hugeicons="ArrowDown01Icon"
          phosphor="ArrowDownIcon"
          remixicon="RiArrowDownLine"
        />
      </MeterRingContent>
    </ProgressRing>
  );
}

// The ring is decoration here: the avatar's fallback and the words beside it carry the meaning.
function WorkingAvatar() {
  return (
    <div className="flex items-center gap-3 text-sm">
      <ProgressRing value={null} aria-hidden className="size-10">
        <MeterRingTrack className="stroke-transparent" />
        <MeterRingIndicator />
        <MeterRingContent>
          <Avatar className="size-8">
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        </MeterRingContent>
      </ProgressRing>
      <span>The assistant is working</span>
    </div>
  );
}

function InButton() {
  return (
    <Button variant="outline">
      <MeterRing
        value={92}
        low={79}
        high={89}
        optimum={0}
        size="sm"
        aria-hidden
      />
      Context 92%
    </Button>
  );
}

const meta: Meta = {
  title: "Components/Meter/Ring",
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  render: () => <MeterRing value={62} aria-label="Context window" />,
};

export const SizesStory: Story = { name: "Sizes", render: () => <Sizes /> };

export const LevelsStory: Story = { name: "Levels", render: () => <Levels /> };

export const Unknown: Story = {
  name: "Unknown and Out of Range",
  render: () => <States />,
};

export const ProgressStory: Story = {
  name: "Progress",
  render: () => <Progress />,
};

export const WithIcon: Story = {
  name: "With an Icon",
  render: () => <CentreIcon />,
};

export const Working: Story = {
  name: "Working Avatar",
  render: () => <WorkingAvatar />,
};

export const InsideAButton: Story = {
  name: "Inside a Button",
  render: () => <InButton />,
};
