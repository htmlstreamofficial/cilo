import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupDropdown } from "@/blocks/button-group/b-button-group-9";

const meta: Meta<typeof ButtonGroupDropdown> = {
  title: "Blocks/ButtonGroup/ButtonGroupDropdown",
  component: ButtonGroupDropdown,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupDropdown>;

export const Default: Story = {};
