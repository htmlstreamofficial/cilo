import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceToolCalls } from "@/blocks/trace/b-trace-16";

const meta: Meta<typeof TraceToolCalls> = {
  title: "Blocks/Trace/TraceToolCalls",
  component: TraceToolCalls,
};

export default meta;
type Story = StoryObj<typeof TraceToolCalls>;

export const Default: Story = {};
