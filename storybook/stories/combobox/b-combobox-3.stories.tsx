import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxWithClear } from "@/blocks/combobox/b-combobox-3";

const meta: Meta<typeof ComboboxWithClear> = {
  title: "Blocks/Combobox/ComboboxWithClear",
  component: ComboboxWithClear,
};

export default meta;
type Story = StoryObj<typeof ComboboxWithClear>;

export const Default: Story = {};
