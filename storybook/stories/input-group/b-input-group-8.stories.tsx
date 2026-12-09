import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupButtonExample } from "@/blocks/input-group/b-input-group-8";

const meta: Meta<typeof InputGroupButtonExample> = {
  title: "Blocks/InputGroup/InputGroupButtonExample",
  component: InputGroupButtonExample,
};

export default meta;
type Story = StoryObj<typeof InputGroupButtonExample>;

export const Default: Story = {};
