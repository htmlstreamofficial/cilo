import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupBlockStart } from "@/blocks/input-group/b-input-group-4";

const meta: Meta<typeof InputGroupBlockStart> = {
  title: "Blocks/InputGroup/InputGroupBlockStart",
  component: InputGroupBlockStart,
};

export default meta;
type Story = StoryObj<typeof InputGroupBlockStart>;

export const Default: Story = {};
