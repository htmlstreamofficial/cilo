import type { Meta, StoryObj } from "@storybook/react-vite";

import { MultipleDisabledCombobox } from "@/blocks/combobox/b-combobox-16";

const meta: Meta<typeof MultipleDisabledCombobox> = {
  title: "Blocks/Combobox/MultipleDisabledCombobox",
  component: MultipleDisabledCombobox,
};

export default meta;
type Story = StoryObj<typeof MultipleDisabledCombobox>;

export const Default: Story = {};
