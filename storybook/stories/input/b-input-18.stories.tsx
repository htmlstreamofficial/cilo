import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputReadOnly } from "@/blocks/input/b-input-18";

const meta: Meta<typeof InputReadOnly> = {
  title: "Blocks/Input/InputReadOnly",
  component: InputReadOnly,
};

export default meta;
type Story = StoryObj<typeof InputReadOnly>;

export const Default: Story = {};
