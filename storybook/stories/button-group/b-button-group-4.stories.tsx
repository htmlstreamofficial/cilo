import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupNested } from "@/blocks/button-group/b-button-group-4";

const meta: Meta<typeof ButtonGroupNested> = {
  title: "Blocks/ButtonGroup/ButtonGroupNested",
  component: ButtonGroupNested,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupNested>;

export const Default: Story = {};
