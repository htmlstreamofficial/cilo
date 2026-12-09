import type { Meta, StoryObj } from "@storybook/react-vite";

import { ClearableSelect } from "@/blocks/select/b-select-14";

const meta: Meta<typeof ClearableSelect> = {
  title: "Blocks/Select/ClearableSelect",
  component: ClearableSelect,
};

export default meta;
type Story = StoryObj<typeof ClearableSelect>;

export const Default: Story = {};
