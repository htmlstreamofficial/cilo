import * as React from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { InputGroup, InputGroupInput } from "@/components/ui/input-group";
import { Beam } from "@/components/ui/cilo/beam/beam";
import type { BeamPaint } from "@/components/ui/cilo/beam/beam";

const PAINTS: BeamPaint[] = ["halo", "aurora", "ember", "mint"];

// A card-like box the beam runs round: positioned; the beam takes its rounding.
function Box({
  children,
  active,
  paint,
}: {
  children: React.ReactNode;
  active?: boolean;
  paint?: BeamPaint;
}) {
  return (
    <div className="relative flex flex-col gap-1 rounded-xl border bg-card p-6 text-card-foreground">
      <Beam active={active} paint={paint} />
      {children}
    </div>
  );
}

function OnACard() {
  return (
    <Box>
      <p className="font-medium">Weekly report</p>
      <p className="text-sm text-muted-foreground">
        Collecting this week&apos;s numbers
      </p>
    </Box>
  );
}

function Paints() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {PAINTS.map((paint) => (
        <Box key={paint} paint={paint}>
          <p className="text-sm font-medium capitalize">{paint}</p>
        </Box>
      ))}
    </div>
  );
}

// active off fades the light out over 200 ms; the beam stays mounted, ready to fade back.
function Inactive() {
  const [active, setActive] = React.useState(false);

  return (
    <div className="flex flex-col items-start gap-4">
      <Box active={active}>
        <p className="font-medium">Weekly report</p>
        <p className="text-sm text-muted-foreground">
          {active ? "Collecting the numbers" : "Waiting to start"}
        </p>
      </Box>
      <Button variant="outline" onClick={() => setActive(!active)}>
        {active ? "Stop" : "Start"}
      </Button>
    </div>
  );
}

// The beam takes its corners from its className: a pill and a circle.
function Shapes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="relative flex h-10 items-center rounded-full border bg-background px-4 text-sm text-muted-foreground">
        <Beam paint="aurora" />
        Ask the agent anything
      </div>
      <div className="relative flex size-16 items-center justify-center rounded-full border bg-background text-sm font-medium">
        <Beam paint="mint" />
        AI
      </div>
    </div>
  );
}

const meta: Meta = {
  title: "Components/Beam/Core",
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

export const Default: Story = { render: () => <OnACard /> };

export const PaintsStory: Story = { name: "Paints", render: () => <Paints /> };

export const InactiveStory: Story = {
  name: "Inactive",
  render: () => <Inactive />,
};

export const ShapesStory: Story = {
  name: "Pill and circle",
  render: () => <Shapes />,
};

// The stock Card in whatever style the toolbar picks: the beam follows its rounding unasked.
export const StockCardStory: Story = {
  name: "Stock card",
  render: () => (
    <Card className="relative max-w-sm">
      <Beam paint="aurora" />
      <CardHeader>
        <CardTitle>Weekly report</CardTitle>
        <CardDescription>
          Switch the style: the light keeps to the card's corners.
        </CardDescription>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
        Collecting this week's numbers.
      </CardContent>
    </Card>
  ),
};

// edge="border": the light is the field's own border, the border colour wherever the comet is not.
export const EdgeStory: Story = {
  name: "On the border",
  render: () => (
    <InputGroup className="relative max-w-sm">
      <Beam edge="border" />
      <InputGroupInput aria-label="Message" placeholder="Message" />
    </InputGroup>
  ),
};

// shape="ring": the inks round the whole edge at rest, brighter and shimmering with focus inside.
export const RingStory: Story = {
  name: "Ring",
  render: function Render() {
    const [focused, setFocused] = React.useState(false);

    return (
      <InputGroup
        className="relative max-w-sm"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        <Beam edge="border" shape="ring" active={focused} />
        <InputGroupInput aria-label="Message" placeholder="Message" />
      </InputGroup>
    );
  },
};
