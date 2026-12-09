import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupInputGroup } from "@/blocks/button-group/b-button-group-8";

const meta: Meta<typeof ButtonGroupInputGroup> = {
  title: "Blocks/ButtonGroup/ButtonGroupInputGroup",
  component: ButtonGroupInputGroup,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupInputGroup>;

export const Default: Story = {};
