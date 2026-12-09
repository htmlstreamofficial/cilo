import type { Meta, StoryObj } from "@storybook/react-vite";

import { AsyncSearchCombobox } from "@/blocks/combobox/b-combobox-23";

const meta: Meta<typeof AsyncSearchCombobox> = {
  title: "Blocks/Combobox/AsyncSearchCombobox",
  component: AsyncSearchCombobox,
};

export default meta;
type Story = StoryObj<typeof AsyncSearchCombobox>;

export const Default: Story = {};
