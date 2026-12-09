import type { Meta, StoryObj } from "@storybook/react-vite";

import { StackingButtonGroup } from "@/blocks/button-group/b-button-group-21";

const meta: Meta<typeof StackingButtonGroup> = {
  title: "Blocks/ButtonGroup/StackingButtonGroup",
  component: StackingButtonGroup,
};

export default meta;
type Story = StoryObj<typeof StackingButtonGroup>;

export const Default: Story = {};
