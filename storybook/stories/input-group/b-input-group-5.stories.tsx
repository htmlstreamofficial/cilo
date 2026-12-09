import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupBlockEnd } from "@/blocks/input-group/b-input-group-5";

const meta: Meta<typeof InputGroupBlockEnd> = {
  title: "Blocks/InputGroup/InputGroupBlockEnd",
  component: InputGroupBlockEnd,
};

export default meta;
type Story = StoryObj<typeof InputGroupBlockEnd>;

export const Default: Story = {};
