import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceStatus } from "@/blocks/trace/b-trace-3";

const meta: Meta<typeof TraceStatus> = {
  title: "Blocks/Trace/TraceStatus",
  component: TraceStatus,
};

export default meta;
type Story = StoryObj<typeof TraceStatus>;

export const Default: Story = {};
