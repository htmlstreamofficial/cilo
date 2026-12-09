import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleIconTooltip } from "@/blocks/toggle/b-toggle-11";

const meta: Meta<typeof ToggleIconTooltip> = {
  title: "Blocks/Toggle/ToggleIconTooltip",
  component: ToggleIconTooltip,
};

export default meta;
type Story = StoryObj<typeof ToggleIconTooltip>;

export const Default: Story = {};
