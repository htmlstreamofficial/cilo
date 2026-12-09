import type { Meta, StoryObj } from "@storybook/react-vite";

import { ButtonGroupInput } from "@/blocks/button-group/b-button-group-7";

const meta: Meta<typeof ButtonGroupInput> = {
  title: "Blocks/ButtonGroup/ButtonGroupInput",
  component: ButtonGroupInput,
};

export default meta;
type Story = StoryObj<typeof ButtonGroupInput>;

export const Default: Story = {};
