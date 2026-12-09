import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelDisabled } from "@/blocks/label/b-label-3";

const meta: Meta<typeof LabelDisabled> = {
  title: "Blocks/Label/LabelDisabled",
  component: LabelDisabled,
};

export default meta;
type Story = StoryObj<typeof LabelDisabled>;

export const Default: Story = {};
