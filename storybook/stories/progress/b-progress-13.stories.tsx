import type { Meta, StoryObj } from "@storybook/react-vite";

import { HeadlineFigureProgress } from "@/blocks/progress/b-progress-13";

const meta: Meta<typeof HeadlineFigureProgress> = {
  title: "Blocks/Progress/HeadlineFigureProgress",
  component: HeadlineFigureProgress,
};

export default meta;
type Story = StoryObj<typeof HeadlineFigureProgress>;

export const Default: Story = {};
