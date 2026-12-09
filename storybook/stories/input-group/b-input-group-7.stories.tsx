import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupTextExample } from "@/blocks/input-group/b-input-group-7";

const meta: Meta<typeof InputGroupTextExample> = {
  title: "Blocks/InputGroup/InputGroupTextExample",
  component: InputGroupTextExample,
};

export default meta;
type Story = StoryObj<typeof InputGroupTextExample>;

export const Default: Story = {};
