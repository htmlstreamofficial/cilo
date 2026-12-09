import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultiSelect } from "@/blocks/select/b-select-8";

const meta: Meta<typeof MultiSelect> = {
  title: "Blocks/Select/MultiSelect",
  component: MultiSelect,
};

export default meta;
type Story = StoryObj<typeof MultiSelect>;

export const Default: Story = {};
