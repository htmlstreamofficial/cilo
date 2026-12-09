import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupDropdown } from "@/blocks/input-group/b-input-group-10";

const meta: Meta<typeof InputGroupDropdown> = {
  title: "Blocks/InputGroup/InputGroupDropdown",
  component: InputGroupDropdown,
};

export default meta;
type Story = StoryObj<typeof InputGroupDropdown>;

export const Default: Story = {};
