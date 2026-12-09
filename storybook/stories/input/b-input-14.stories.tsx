import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputForm } from "@/blocks/input/b-input-14";

const meta: Meta<typeof InputForm> = {
  title: "Blocks/Input/InputForm",
  component: InputForm,
};

export default meta;
type Story = StoryObj<typeof InputForm>;

export const Default: Story = {};
