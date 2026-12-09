import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputGrid } from "@/blocks/input/b-input-9";

const meta: Meta<typeof InputGrid> = {
  title: "Blocks/Input/InputGrid",
  component: InputGrid,
};

export default meta;
type Story = StoryObj<typeof InputGrid>;

export const Default: Story = {};
