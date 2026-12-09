import type { Meta, StoryObj } from "@storybook/react-vite";

import { LargeListCombobox } from "@/blocks/combobox/b-combobox-11";

const meta: Meta<typeof LargeListCombobox> = {
  title: "Blocks/Combobox/LargeListCombobox",
  component: LargeListCombobox,
};

export default meta;
type Story = StoryObj<typeof LargeListCombobox>;

export const Default: Story = {};
