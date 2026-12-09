import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceThinking } from "@/blocks/trace/b-trace-15";

const meta: Meta<typeof TraceThinking> = {
  title: "Blocks/Trace/TraceThinking",
  component: TraceThinking,
};

export default meta;
type Story = StoryObj<typeof TraceThinking>;

export const Default: Story = {};
