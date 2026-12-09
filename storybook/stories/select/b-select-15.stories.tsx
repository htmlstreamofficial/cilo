import type { Meta, StoryObj } from "@storybook/react-vite";

import { ReadOnlySelect } from "@/blocks/select/b-select-15";

const meta: Meta<typeof ReadOnlySelect> = {
  title: "Blocks/Select/ReadOnlySelect",
  component: ReadOnlySelect,
};

export default meta;
type Story = StoryObj<typeof ReadOnlySelect>;

export const Default: Story = {};
