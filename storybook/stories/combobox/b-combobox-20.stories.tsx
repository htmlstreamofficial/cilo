import type { Meta, StoryObj } from "@storybook/react-vite";

import { MentionCombobox } from "@/blocks/combobox/b-combobox-20";

const meta: Meta<typeof MentionCombobox> = {
  title: "Blocks/Combobox/MentionCombobox",
  component: MentionCombobox,
};

export default meta;
type Story = StoryObj<typeof MentionCombobox>;

export const Default: Story = {};
