import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGroupWithTooltip } from "@/blocks/input-group/b-input-group-14";

const meta: Meta<typeof InputGroupWithTooltip> = {
  title: "Blocks/InputGroup/InputGroupWithTooltip",
  component: InputGroupWithTooltip,
};

export default meta;
type Story = StoryObj<typeof InputGroupWithTooltip>;

export const Default: Story = {};
