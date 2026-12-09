import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupDemo } from "@/blocks/button-group/b-button-group-1";

const meta: Meta<typeof ButtonGroupDemo> = {
  title: "Blocks/ButtonGroup/ButtonGroupDemo",
  component: ButtonGroupDemo,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupDemo>;

export const Default: Story = {};
