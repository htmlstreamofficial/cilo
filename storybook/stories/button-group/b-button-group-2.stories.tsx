import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupOrientation } from "@/blocks/button-group/b-button-group-2";

const meta: Meta<typeof ButtonGroupOrientation> = {
  title: "Blocks/ButtonGroup/ButtonGroupOrientation",
  component: ButtonGroupOrientation,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupOrientation>;

export const Default: Story = {};
