import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceGroupDemo } from "@/blocks/trace/b-trace-10";

const meta: Meta<typeof TraceGroupDemo> = {
  title: "Blocks/Trace/TraceGroupDemo",
  component: TraceGroupDemo,
};

export default meta;
type Story = StoryObj<typeof TraceGroupDemo>;

export const Default: Story = {};
