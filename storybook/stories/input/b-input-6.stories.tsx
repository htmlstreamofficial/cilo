import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputInvalid } from "@/blocks/input/b-input-6";

const meta: Meta<typeof InputInvalid> = {
  title: "Blocks/Input/InputInvalid",
  component: InputInvalid,
};

export default meta;
type Story = StoryObj<typeof InputInvalid>;

export const Default: Story = {};
