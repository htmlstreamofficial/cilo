import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputBadge } from "@/blocks/input/b-input-11";

const meta: Meta<typeof InputBadge> = {
  title: "Blocks/Input/InputBadge",
  component: InputBadge,
};

export default meta;
type Story = StoryObj<typeof InputBadge>;

export const Default: Story = {};
