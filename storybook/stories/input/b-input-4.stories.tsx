import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputFieldgroup } from "@/blocks/input/b-input-4";

const meta: Meta<typeof InputFieldgroup> = {
  title: "Blocks/Input/InputFieldgroup",
  component: InputFieldgroup,
};

export default meta;
type Story = StoryObj<typeof InputFieldgroup>;

export const Default: Story = {};
