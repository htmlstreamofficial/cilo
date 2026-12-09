import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceLink } from "@/blocks/trace/b-trace-7";

const meta: Meta<typeof TraceLink> = {
  title: "Blocks/Trace/TraceLink",
  component: TraceLink,
};

export default meta;
type Story = StoryObj<typeof TraceLink>;

export const Default: Story = {};
