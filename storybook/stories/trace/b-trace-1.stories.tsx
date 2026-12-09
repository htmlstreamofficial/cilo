import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceDemo } from "@/blocks/trace/b-trace-1";

const meta: Meta<typeof TraceDemo> = {
  title: "Blocks/Trace/TraceDemo",
  component: TraceDemo,
};

export default meta;
type Story = StoryObj<typeof TraceDemo>;

export const Default: Story = {};
