import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputInline } from "@/blocks/input/b-input-8";

const meta: Meta<typeof InputInline> = {
  title: "Blocks/Input/InputInline",
  component: InputInline,
};

export default meta;
type Story = StoryObj<typeof InputInline>;

export const Default: Story = {};
