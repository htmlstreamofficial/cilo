import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceSteps } from "@/blocks/trace/b-trace-12";

const meta: Meta<typeof TraceSteps> = {
  title: "Blocks/Trace/TraceSteps",
  component: TraceSteps,
};

export default meta;
type Story = StoryObj<typeof TraceSteps>;

export const Default: Story = {};
