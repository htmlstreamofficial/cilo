import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupInlineEnd } from "@/blocks/input-group/b-input-group-3";

const meta: Meta<typeof InputGroupInlineEnd> = {
  title: "Blocks/InputGroup/InputGroupInlineEnd",
  component: InputGroupInlineEnd,
};

export default meta;
type Story = StoryObj<typeof InputGroupInlineEnd>;

export const Default: Story = {};
