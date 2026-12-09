import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconButtonGroup } from "@/blocks/button-group/b-button-group-12";

const meta: Meta<typeof IconButtonGroup> = {
  title: "Blocks/ButtonGroup/IconButtonGroup",
  component: IconButtonGroup,
};

export default meta;
type Story = StoryObj<typeof IconButtonGroup>;

export const Default: Story = {};
