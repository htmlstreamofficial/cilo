import type { Meta, StoryObj } from "@storybook/react-vite";

import { IndependentPendingButtonGroup } from "@/blocks/button-group/b-button-group-20";

const meta: Meta<typeof IndependentPendingButtonGroup> = {
  title: "Blocks/ButtonGroup/IndependentPendingButtonGroup",
  component: IndependentPendingButtonGroup,
};

export default meta;
type Story = StoryObj<typeof IndependentPendingButtonGroup>;

export const Default: Story = {};
