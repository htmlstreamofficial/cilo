import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputDisabled } from "@/blocks/input/b-input-5";

const meta: Meta<typeof InputDisabled> = {
  title: "Blocks/Input/InputDisabled",
  component: InputDisabled,
};

export default meta;
type Story = StoryObj<typeof InputDisabled>;

export const Default: Story = {};
