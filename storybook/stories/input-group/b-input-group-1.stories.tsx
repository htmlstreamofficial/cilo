import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupDemo } from "@/blocks/input-group/b-input-group-1";

const meta: Meta<typeof InputGroupDemo> = {
  title: "Blocks/InputGroup/InputGroupDemo",
  component: InputGroupDemo,
};

export default meta;
type Story = StoryObj<typeof InputGroupDemo>;

export const Default: Story = {};
