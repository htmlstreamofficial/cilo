import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupVerticalNested } from "@/blocks/button-group/b-button-group-17";

const meta: Meta<typeof ButtonGroupVerticalNested> = {
  title: "Blocks/ButtonGroup/ButtonGroupVerticalNested",
  component: ButtonGroupVerticalNested,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupVerticalNested>;

export const Default: Story = {};
