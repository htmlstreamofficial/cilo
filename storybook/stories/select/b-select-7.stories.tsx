import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconSelect } from "@/blocks/select/b-select-7";

const meta: Meta<typeof IconSelect> = {
  title: "Blocks/Select/IconSelect",
  component: IconSelect,
};

export default meta;
type Story = StoryObj<typeof IconSelect>;

export const Default: Story = {};
