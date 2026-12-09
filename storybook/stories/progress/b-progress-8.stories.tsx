import type { Meta, StoryObj } from "@storybook/react-vite";

import { RevisedTotalProgress } from "@/blocks/progress/b-progress-8";

const meta: Meta<typeof RevisedTotalProgress> = {
  title: "Blocks/Progress/RevisedTotalProgress",
  component: RevisedTotalProgress,
};

export default meta;
type Story = StoryObj<typeof RevisedTotalProgress>;

export const Default: Story = {};
