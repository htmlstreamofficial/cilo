import type { Meta, StoryObj } from "@storybook/react-vite";

import { PauseCancelProgress } from "@/blocks/progress/b-progress-9";

const meta: Meta<typeof PauseCancelProgress> = {
  title: "Blocks/Progress/PauseCancelProgress",
  component: PauseCancelProgress,
};

export default meta;
type Story = StoryObj<typeof PauseCancelProgress>;

export const Default: Story = {};
