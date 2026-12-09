import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupWithLike } from "@/blocks/button-group/b-button-group-16";

const meta: Meta<typeof ButtonGroupWithLike> = {
  title: "Blocks/ButtonGroup/ButtonGroupWithLike",
  component: ButtonGroupWithLike,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupWithLike>;

export const Default: Story = {};
