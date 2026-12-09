import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputCleaned } from "@/blocks/input/b-input-17";

const meta: Meta<typeof InputCleaned> = {
  title: "Blocks/Input/InputCleaned",
  component: InputCleaned,
};

export default meta;
type Story = StoryObj<typeof InputCleaned>;

export const Default: Story = {};
