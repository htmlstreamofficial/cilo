import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupPopover } from "@/blocks/button-group/b-button-group-11";

const meta: Meta<typeof ButtonGroupPopover> = {
  title: "Blocks/ButtonGroup/ButtonGroupPopover",
  component: ButtonGroupPopover,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupPopover>;

export const Default: Story = {};
