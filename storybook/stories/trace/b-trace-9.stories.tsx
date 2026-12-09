import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceSheet } from "@/blocks/trace/b-trace-9";

const meta: Meta<typeof TraceSheet> = {
  title: "Blocks/Trace/TraceSheet",
  component: TraceSheet,
};

export default meta;
type Story = StoryObj<typeof TraceSheet>;

export const Default: Story = {};
