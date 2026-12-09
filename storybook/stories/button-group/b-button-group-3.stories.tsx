import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupSize } from "@/blocks/button-group/b-button-group-3";

const meta: Meta<typeof ButtonGroupSize> = {
  title: "Blocks/ButtonGroup/ButtonGroupSize",
  component: ButtonGroupSize,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupSize>;

export const Default: Story = {};
