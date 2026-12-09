import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelLong } from "@/blocks/label/b-label-7";

const meta: Meta<typeof LabelLong> = {
  title: "Blocks/Label/LabelLong",
  component: LabelLong,
};

export default meta;
type Story = StoryObj<typeof LabelLong>;

export const Default: Story = {};
