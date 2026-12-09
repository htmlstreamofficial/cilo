import type { Meta, StoryObj } from "@storybook/react-vite";

import { CardNumberInputGroup } from "@/blocks/input-group/b-input-group-23";

const meta: Meta<typeof CardNumberInputGroup> = {
  title: "Blocks/InputGroup/CardNumberInputGroup",
  component: CardNumberInputGroup,
};

export default meta;
type Story = StoryObj<typeof CardNumberInputGroup>;

export const Default: Story = {};
