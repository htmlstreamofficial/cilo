import type { Meta, StoryObj } from "@storybook/react-vite";

import { CounterSelect } from "@/blocks/select/b-select-9";

const meta: Meta<typeof CounterSelect> = {
  title: "Blocks/Select/CounterSelect",
  component: CounterSelect,
};

export default meta;
type Story = StoryObj<typeof CounterSelect>;

export const Default: Story = {};
