import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputButtonGroup } from "@/blocks/input/b-input-13";

const meta: Meta<typeof InputButtonGroup> = {
  title: "Blocks/Input/InputButtonGroup",
  component: InputButtonGroup,
};

export default meta;
type Story = StoryObj<typeof InputButtonGroup>;

export const Default: Story = {};
