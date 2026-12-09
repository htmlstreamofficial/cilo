import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceStatic } from "@/blocks/trace/b-trace-2";

const meta: Meta<typeof TraceStatic> = {
  title: "Blocks/Trace/TraceStatic",
  component: TraceStatic,
};

export default meta;
type Story = StoryObj<typeof TraceStatic>;

export const Default: Story = {};
