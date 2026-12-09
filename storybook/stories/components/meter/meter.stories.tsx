import type { Meta, StoryObj } from "@storybook/react-vite";

import {
  Meter,
  MeterLabel,
  MeterValue,
} from "@/components/ui/cilo/meter/meter";

interface ReadingArgs {
  value: number;
  max: number;
}

const GIGABYTES: Intl.NumberFormatOptions = {
  style: "unit",
  unit: "gigabyte",
  maximumFractionDigits: 1,
};

function Storage({ value, max }: ReadingArgs) {
  return (
    <Meter value={value} max={max} format={GIGABYTES} locale="en-US">
      <MeterLabel>Storage</MeterLabel>
      <MeterValue>{(formatted) => `${formatted} of ${max} GB`}</MeterValue>
    </Meter>
  );
}

// "≥ 80 % warn, ≥ 90 % alarm" on whole percents: low and high sit one below each edge.
function ContextWindow() {
  return (
    <div className="flex flex-col gap-6">
      {[60, 85, 95].map((value) => (
        <Meter
          key={value}
          value={value}
          low={79}
          high={89}
          optimum={0}
          locale="en-US"
        >
          <MeterLabel>Context window</MeterLabel>
          <MeterValue />
        </Meter>
      ))}
    </div>
  );
}

function Battery() {
  return (
    <div className="flex flex-col gap-6">
      {[80, 35, 12].map((value) => (
        <Meter
          key={value}
          value={value}
          low={20}
          high={50}
          optimum={100}
          locale="en-US"
        >
          <MeterLabel>Battery</MeterLabel>
          <MeterValue />
        </Meter>
      ))}
    </div>
  );
}

function Unavailable() {
  return (
    <Meter value={null} locale="en-US">
      <MeterLabel>Seats in use</MeterLabel>
      <MeterValue />
    </Meter>
  );
}

function AboveRange() {
  return (
    <Meter value={1240} max={1000} locale="en-US" format={{ style: "decimal" }}>
      <MeterLabel>API calls this month</MeterLabel>
      <MeterValue>{(formatted) => `${formatted} of 1,000`}</MeterValue>
    </Meter>
  );
}

function Unlabelled() {
  return <Meter value={42} aria-label="Upload quota" locale="en-US" />;
}

const meta: Meta = {
  title: "Components/Meter/Core",
  decorators: [
    (Story) => (
      <div className="w-full max-w-xs">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj;

export const Default: StoryObj<ReadingArgs> = {
  args: { value: 74.5, max: 128 },
  render: (args) => <Storage {...args} />,
};

export const Levels: Story = {
  name: "Levels",
  render: () => <ContextWindow />,
};

export const HigherIsBetter: Story = {
  name: "Higher Is Better",
  render: () => <Battery />,
};

export const Unknown: Story = { render: () => <Unavailable /> };

export const OutOfRange: Story = {
  name: "Out of Range",
  render: () => <AboveRange />,
};

export const BarOnly: Story = {
  name: "Bar Only",
  render: () => <Unlabelled />,
};
