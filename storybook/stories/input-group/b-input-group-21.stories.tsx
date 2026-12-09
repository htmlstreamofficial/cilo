import type { Meta, StoryObj } from "@storybook/react-vite";

import { CountDifferenceInputGroup } from "@/blocks/input-group/b-input-group-21";

const meta: Meta<typeof CountDifferenceInputGroup> = {
  title: "Blocks/InputGroup/CountDifferenceInputGroup",
  component: CountDifferenceInputGroup,
};

export default meta;
type Story = StoryObj<typeof CountDifferenceInputGroup>;

export const Default: Story = {};
