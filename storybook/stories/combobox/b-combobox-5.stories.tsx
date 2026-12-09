import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxWithCustomItems } from "@/blocks/combobox/b-combobox-5";

const meta: Meta<typeof ComboboxWithCustomItems> = {
  title: "Blocks/Combobox/ComboboxWithCustomItems",
  component: ComboboxWithCustomItems,
};

export default meta;
type Story = StoryObj<typeof ComboboxWithCustomItems>;

export const Default: Story = {};
