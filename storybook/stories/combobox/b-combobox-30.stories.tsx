import type { Meta, StoryObj } from "@storybook/react-vite";

import { CreatableTagsCombobox } from "@/blocks/combobox/b-combobox-30";

const meta: Meta<typeof CreatableTagsCombobox> = {
  title: "Blocks/Combobox/CreatableTagsCombobox",
  component: CreatableTagsCombobox,
};

export default meta;
type Story = StoryObj<typeof CreatableTagsCombobox>;

export const Default: Story = {};
