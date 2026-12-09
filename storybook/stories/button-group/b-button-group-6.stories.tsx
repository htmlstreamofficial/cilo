import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupSplit } from "@/blocks/button-group/b-button-group-6";

const meta: Meta<typeof ButtonGroupSplit> = {
  title: "Blocks/ButtonGroup/ButtonGroupSplit",
  component: ButtonGroupSplit,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupSplit>;

export const Default: Story = {};
