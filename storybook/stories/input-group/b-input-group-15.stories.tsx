import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupWithPopover } from "@/blocks/input-group/b-input-group-15";

const meta: Meta<typeof InputGroupWithPopover> = {
  title: "Blocks/InputGroup/InputGroupWithPopover",
  component: InputGroupWithPopover,
};

export default meta;
type Story = StoryObj<typeof InputGroupWithPopover>;

export const Default: Story = {};
