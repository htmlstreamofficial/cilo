import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputInputGroup } from "@/blocks/input/b-input-12";

const meta: Meta<typeof InputInputGroup> = {
  title: "Blocks/Input/InputInputGroup",
  component: InputInputGroup,
};

export default meta;
type Story = StoryObj<typeof InputInputGroup>;

export const Default: Story = {};
