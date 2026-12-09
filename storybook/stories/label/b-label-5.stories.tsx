import type { Meta, StoryObj } from "@storybook/react-vite";

import { LabelRequiredOptional } from "@/blocks/label/b-label-5";

const meta: Meta<typeof LabelRequiredOptional> = {
  title: "Blocks/Label/LabelRequiredOptional",
  component: LabelRequiredOptional,
};

export default meta;
type Story = StoryObj<typeof LabelRequiredOptional>;

export const Default: Story = {};
