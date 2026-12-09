import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupTextareaExample } from "@/blocks/input-group/b-input-group-12";

const meta: Meta<typeof InputGroupTextareaExample> = {
  title: "Blocks/InputGroup/InputGroupTextareaExample",
  component: InputGroupTextareaExample,
};

export default meta;
type Story = StoryObj<typeof InputGroupTextareaExample>;

export const Default: Story = {};
