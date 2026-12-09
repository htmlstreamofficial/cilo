import type { Meta, StoryObj } from "@storybook/react-vite";

import { InputWithSelect } from "@/blocks/input/b-input-15";

const meta: Meta<typeof InputWithSelect> = {
  title: "Blocks/Input/InputWithSelect",
  component: InputWithSelect,
};

export default meta;
type Story = StoryObj<typeof InputWithSelect>;

export const Default: Story = {};
