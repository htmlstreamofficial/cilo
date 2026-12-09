import type { Meta, StoryObj } from "@storybook/react-vite";

import { AssigneeCombobox } from "@/blocks/combobox/b-combobox-22";

const meta: Meta<typeof AssigneeCombobox> = {
  title: "Blocks/Combobox/AssigneeCombobox",
  component: AssigneeCombobox,
};

export default meta;
type Story = StoryObj<typeof AssigneeCombobox>;

export const Default: Story = {};
