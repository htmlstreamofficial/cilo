import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressWithLabel } from "@/blocks/progress/b-progress-2";

const meta: Meta<typeof ProgressWithLabel> = {
  title: "Blocks/Progress/ProgressWithLabel",
  component: ProgressWithLabel,
};

export default meta;
type Story = StoryObj<typeof ProgressWithLabel>;

export const Default: Story = {};
