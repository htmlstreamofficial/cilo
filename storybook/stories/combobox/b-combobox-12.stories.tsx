import type { Meta, StoryObj } from "@storybook/react-vite";

import { OtherInputsCombobox } from "@/blocks/combobox/b-combobox-12";

const meta: Meta<typeof OtherInputsCombobox> = {
  title: "Blocks/Combobox/OtherInputsCombobox",
  component: OtherInputsCombobox,
};

export default meta;
type Story = StoryObj<typeof OtherInputsCombobox>;

export const Default: Story = {};
