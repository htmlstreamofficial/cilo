import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxBasic } from "@/blocks/combobox/b-combobox-1";

const meta: Meta<typeof ComboboxBasic> = {
  title: "Blocks/Combobox/ComboboxBasic",
  component: ComboboxBasic,
};

export default meta;
type Story = StoryObj<typeof ComboboxBasic>;

export const Default: Story = {};
