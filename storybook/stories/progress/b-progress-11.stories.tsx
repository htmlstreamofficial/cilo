import type { Meta, StoryObj } from "@storybook/react-vite";

import { PhasesProgress } from "@/blocks/progress/b-progress-11";

const meta: Meta<typeof PhasesProgress> = {
  title: "Blocks/Progress/PhasesProgress",
  component: PhasesProgress,
};

export default meta;
type Story = StoryObj<typeof PhasesProgress>;

export const Default: Story = {};
