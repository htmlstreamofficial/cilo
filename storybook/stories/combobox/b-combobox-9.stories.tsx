import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxPopup } from "@/blocks/combobox/b-combobox-9";

const meta: Meta<typeof ComboboxPopup> = {
  title: "Blocks/Combobox/ComboboxPopup",
  component: ComboboxPopup,
};

export default meta;
type Story = StoryObj<typeof ComboboxPopup>;

export const Default: Story = {};
