import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupKbd } from "@/blocks/input-group/b-input-group-9";

const meta: Meta<typeof InputGroupKbd> = {
  title: "Blocks/InputGroup/InputGroupKbd",
  component: InputGroupKbd,
};

export default meta;
type Story = StoryObj<typeof InputGroupKbd>;

export const Default: Story = {};
