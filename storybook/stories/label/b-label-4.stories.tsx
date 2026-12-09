import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelWithTextarea } from "@/blocks/label/b-label-4";

const meta: Meta<typeof LabelWithTextarea> = {
  title: "Blocks/Label/LabelWithTextarea",
  component: LabelWithTextarea,
};

export default meta;
type Story = StoryObj<typeof LabelWithTextarea>;

export const Default: Story = {};
