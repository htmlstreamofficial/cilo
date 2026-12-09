import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceCollapsibleDemo } from "@/blocks/trace/b-trace-5";

const meta: Meta<typeof TraceCollapsibleDemo> = {
  title: "Blocks/Trace/TraceCollapsibleDemo",
  component: TraceCollapsibleDemo,
};

export default meta;
type Story = StoryObj<typeof TraceCollapsibleDemo>;

export const Default: Story = {};
