import type { Meta, StoryObj } from "@storybook/react-vite";

import { ComboboxAutoHighlight } from "@/blocks/combobox/b-combobox-8";

const meta: Meta<typeof ComboboxAutoHighlight> = {
  title: "Blocks/Combobox/ComboboxAutoHighlight",
  component: ComboboxAutoHighlight,
};

export default meta;
type Story = StoryObj<typeof ComboboxAutoHighlight>;

export const Default: Story = {};
