import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedMultiSelect } from "@/blocks/select/b-select-10";

const meta: Meta<typeof GroupedMultiSelect> = {
  title: "Blocks/Select/GroupedMultiSelect",
  component: GroupedMultiSelect,
};

export default meta;
type Story = StoryObj<typeof GroupedMultiSelect>;

export const Default: Story = {};
