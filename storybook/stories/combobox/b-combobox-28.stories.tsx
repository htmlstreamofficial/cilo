import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnavailableValueCombobox } from "@/blocks/combobox/b-combobox-28";

const meta: Meta<typeof UnavailableValueCombobox> = {
  title: "Blocks/Combobox/UnavailableValueCombobox",
  component: UnavailableValueCombobox,
};

export default meta;
type Story = StoryObj<typeof UnavailableValueCombobox>;

export const Default: Story = {};
