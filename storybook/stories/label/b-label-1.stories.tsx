import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelDemo } from "@/blocks/label/b-label-1";

const meta: Meta<typeof LabelDemo> = {
  title: "Blocks/Label/LabelDemo",
  component: LabelDemo,
};

export default meta;
type Story = StoryObj<typeof LabelDemo>;

export const Default: Story = {};
