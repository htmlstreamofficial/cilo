import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputField } from "@/blocks/input/b-input-3";

const meta: Meta<typeof InputField> = {
  title: "Blocks/Input/InputField",
  component: InputField,
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {};
