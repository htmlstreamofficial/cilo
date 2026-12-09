import type { Meta, StoryObj } from "@storybook/react-vite";

import { RetryKeptProgress } from "@/blocks/progress/b-progress-10";

const meta: Meta<typeof RetryKeptProgress> = {
  title: "Blocks/Progress/RetryKeptProgress",
  component: RetryKeptProgress,
};

export default meta;
type Story = StoryObj<typeof RetryKeptProgress>;

export const Default: Story = {};
