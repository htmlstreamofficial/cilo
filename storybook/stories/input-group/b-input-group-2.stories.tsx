import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupInlineStart } from "@/blocks/input-group/b-input-group-2";

const meta: Meta<typeof InputGroupInlineStart> = {
  title: "Blocks/InputGroup/InputGroupInlineStart",
  component: InputGroupInlineStart,
};

export default meta;
type Story = StoryObj<typeof InputGroupInlineStart>;

export const Default: Story = {};
