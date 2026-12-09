import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupIcon } from "@/blocks/input-group/b-input-group-6";

const meta: Meta<typeof InputGroupIcon> = {
  title: "Blocks/InputGroup/InputGroupIcon",
  component: InputGroupIcon,
};

export default meta;
type Story = StoryObj<typeof InputGroupIcon>;

export const Default: Story = {};
