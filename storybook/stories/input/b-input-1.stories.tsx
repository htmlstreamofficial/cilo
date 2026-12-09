import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputDemo } from "@/blocks/input/b-input-1";

const meta: Meta<typeof InputDemo> = {
  title: "Blocks/Input/InputDemo",
  component: InputDemo,
};

export default meta;
type Story = StoryObj<typeof InputDemo>;

export const Default: Story = {};
