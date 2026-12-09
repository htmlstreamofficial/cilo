import type { Meta, StoryObj } from "@storybook/react-vite";

import { CreatableCombobox } from "@/blocks/combobox/b-combobox-21";

const meta: Meta<typeof CreatableCombobox> = {
  title: "Blocks/Combobox/CreatableCombobox",
  component: CreatableCombobox,
};

export default meta;
type Story = StoryObj<typeof CreatableCombobox>;

export const Default: Story = {};
