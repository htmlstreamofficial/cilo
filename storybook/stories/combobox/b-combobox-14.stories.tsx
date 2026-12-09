import type { Meta, StoryObj } from "@storybook/react-vite";

import { DisabledItemsCombobox } from "@/blocks/combobox/b-combobox-14";

const meta: Meta<typeof DisabledItemsCombobox> = {
  title: "Blocks/Combobox/DisabledItemsCombobox",
  component: DisabledItemsCombobox,
};

export default meta;
type Story = StoryObj<typeof DisabledItemsCombobox>;

export const Default: Story = {};
