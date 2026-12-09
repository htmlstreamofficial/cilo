import type { Meta, StoryObj } from "@storybook/react-vite";

import { LimitedMultiSelect } from "@/blocks/select/b-select-17";

const meta: Meta<typeof LimitedMultiSelect> = {
  title: "Blocks/Select/LimitedMultiSelect",
  component: LimitedMultiSelect,
};

export default meta;
type Story = StoryObj<typeof LimitedMultiSelect>;

export const Default: Story = {};
