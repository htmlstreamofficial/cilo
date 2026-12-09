import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxMultiple } from "@/blocks/combobox/b-combobox-2";

const meta: Meta<typeof ComboboxMultiple> = {
  title: "Blocks/Combobox/ComboboxMultiple",
  component: ComboboxMultiple,
};

export default meta;
type Story = StoryObj<typeof ComboboxMultiple>;

export const Default: Story = {};
