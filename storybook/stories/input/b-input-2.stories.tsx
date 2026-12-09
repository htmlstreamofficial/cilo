import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputBasic } from "@/blocks/input/b-input-2";

const meta: Meta<typeof InputBasic> = {
  title: "Blocks/Input/InputBasic",
  component: InputBasic,
};

export default meta;
type Story = StoryObj<typeof InputBasic>;

export const Default: Story = {};
