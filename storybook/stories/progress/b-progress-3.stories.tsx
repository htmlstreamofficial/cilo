import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressControlled } from "@/blocks/progress/b-progress-3";

const meta: Meta<typeof ProgressControlled> = {
  title: "Blocks/Progress/ProgressControlled",
  component: ProgressControlled,
};

export default meta;
type Story = StoryObj<typeof ProgressControlled>;

export const Default: Story = {};
