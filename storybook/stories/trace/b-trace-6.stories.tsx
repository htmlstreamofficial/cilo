import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceOpen } from "@/blocks/trace/b-trace-6";

const meta: Meta<typeof TraceOpen> = {
  title: "Blocks/Trace/TraceOpen",
  component: TraceOpen,
};

export default meta;
type Story = StoryObj<typeof TraceOpen>;

export const Default: Story = {};
