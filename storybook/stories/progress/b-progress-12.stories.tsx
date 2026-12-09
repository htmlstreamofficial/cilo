import type { Meta, StoryObj } from "@storybook/react-vite";

import { FinishingProgress } from "@/blocks/progress/b-progress-12";

const meta: Meta<typeof FinishingProgress> = {
  title: "Blocks/Progress/FinishingProgress",
  component: FinishingProgress,
};

export default meta;
type Story = StoryObj<typeof FinishingProgress>;

export const Default: Story = {};
