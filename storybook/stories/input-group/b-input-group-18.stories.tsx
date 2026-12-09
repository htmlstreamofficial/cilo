import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupWithLabel } from "@/blocks/input-group/b-input-group-18";

const meta: Meta<typeof InputGroupWithLabel> = {
  title: "Blocks/InputGroup/InputGroupWithLabel",
  component: InputGroupWithLabel,
};

export default meta;
type Story = StoryObj<typeof InputGroupWithLabel>;

export const Default: Story = {};
