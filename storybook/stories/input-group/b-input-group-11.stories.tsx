import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupSpinner } from "@/blocks/input-group/b-input-group-11";

const meta: Meta<typeof InputGroupSpinner> = {
  title: "Blocks/InputGroup/InputGroupSpinner",
  component: InputGroupSpinner,
};

export default meta;
type Story = StoryObj<typeof InputGroupSpinner>;

export const Default: Story = {};
