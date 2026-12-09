import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupButtonGroup } from "@/blocks/input-group/b-input-group-17";

const meta: Meta<typeof InputGroupButtonGroup> = {
  title: "Blocks/InputGroup/InputGroupButtonGroup",
  component: InputGroupButtonGroup,
};

export default meta;
type Story = StoryObj<typeof InputGroupButtonGroup>;

export const Default: Story = {};
