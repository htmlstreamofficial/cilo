import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressDemo } from "@/blocks/progress/b-progress-1";

const meta: Meta<typeof ProgressDemo> = {
  title: "Blocks/Progress/ProgressDemo",
  component: ProgressDemo,
};

export default meta;
type Story = StoryObj<typeof ProgressDemo>;

export const Default: Story = {};
