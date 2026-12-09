import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnknownThenMeasuredProgress } from "@/blocks/progress/b-progress-7";

const meta: Meta<typeof UnknownThenMeasuredProgress> = {
  title: "Blocks/Progress/UnknownThenMeasuredProgress",
  component: UnknownThenMeasuredProgress,
};

export default meta;
type Story = StoryObj<typeof UnknownThenMeasuredProgress>;

export const Default: Story = {};
