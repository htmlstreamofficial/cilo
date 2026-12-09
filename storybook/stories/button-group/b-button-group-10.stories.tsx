import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupSelect } from "@/blocks/button-group/b-button-group-10";

const meta: Meta<typeof ButtonGroupSelect> = {
  title: "Blocks/ButtonGroup/ButtonGroupSelect",
  component: ButtonGroupSelect,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupSelect>;

export const Default: Story = {};
