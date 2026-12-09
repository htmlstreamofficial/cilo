import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupStates } from "@/blocks/input-group/b-input-group-16";

const meta: Meta<typeof InputGroupStates> = {
  title: "Blocks/InputGroup/InputGroupStates",
  component: InputGroupStates,
};

export default meta;
type Story = StoryObj<typeof InputGroupStates>;

export const Default: Story = {};
