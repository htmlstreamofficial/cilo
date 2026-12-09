import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceDialog } from "@/blocks/trace/b-trace-8";

const meta: Meta<typeof TraceDialog> = {
  title: "Blocks/Trace/TraceDialog",
  component: TraceDialog,
};

export default meta;
type Story = StoryObj<typeof TraceDialog>;

export const Default: Story = {};
