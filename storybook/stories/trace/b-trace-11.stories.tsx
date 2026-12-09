import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceSources } from "@/blocks/trace/b-trace-11";

const meta: Meta<typeof TraceSources> = {
  title: "Blocks/Trace/TraceSources",
  component: TraceSources,
};

export default meta;
type Story = StoryObj<typeof TraceSources>;

export const Default: Story = {};
