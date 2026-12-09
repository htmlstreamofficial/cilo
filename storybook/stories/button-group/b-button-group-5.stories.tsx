import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupSeparatorDemo } from "@/blocks/button-group/b-button-group-5";

const meta: Meta<typeof ButtonGroupSeparatorDemo> = {
  title: "Blocks/ButtonGroup/ButtonGroupSeparatorDemo",
  component: ButtonGroupSeparatorDemo,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupSeparatorDemo>;

export const Default: Story = {};
