import type { Meta, StoryObj } from "@storybook/react-vite";

import { ProgressTaskRows } from "@/blocks/progress/b-progress-6";

const meta: Meta<typeof ProgressTaskRows> = {
  title: "Blocks/Progress/ProgressTaskRows",
  component: ProgressTaskRows,
};

export default meta;
type Story = StoryObj<typeof ProgressTaskRows>;

export const Default: Story = {};
