import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceDescriptionDemo } from "@/blocks/trace/b-trace-4";

const meta: Meta<typeof TraceDescriptionDemo> = {
  title: "Blocks/Trace/TraceDescriptionDemo",
  component: TraceDescriptionDemo,
};

export default meta;
type Story = StoryObj<typeof TraceDescriptionDemo>;

export const Default: Story = {};
