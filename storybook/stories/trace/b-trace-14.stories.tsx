import type { Meta, StoryObj } from "@storybook/react-vite";

import { TraceTurn } from "@/blocks/trace/b-trace-14";

const meta: Meta<typeof TraceTurn> = {
  title: "Blocks/Trace/TraceTurn",
  component: TraceTurn,
};

export default meta;
type Story = StoryObj<typeof TraceTurn>;

export const Default: Story = {};
