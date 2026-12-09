import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxInvalid } from "@/blocks/combobox/b-combobox-6";

const meta: Meta<typeof ComboboxInvalid> = {
  title: "Blocks/Combobox/ComboboxInvalid",
  component: ComboboxInvalid,
};

export default meta;
type Story = StoryObj<typeof ComboboxInvalid>;

export const Default: Story = {};
