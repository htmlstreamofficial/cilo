import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxWithGroupsAndSeparator } from "@/blocks/combobox/b-combobox-4";

const meta: Meta<typeof ComboboxWithGroupsAndSeparator> = {
  title: "Blocks/Combobox/ComboboxWithGroupsAndSeparator",
  component: ComboboxWithGroupsAndSeparator,
};

export default meta;
type Story = StoryObj<typeof ComboboxWithGroupsAndSeparator>;

export const Default: Story = {};
