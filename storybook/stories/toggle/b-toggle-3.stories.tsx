import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleText } from "@/blocks/toggle/b-toggle-3";

const meta: Meta<typeof ToggleText> = {
  title: "Blocks/Toggle/ToggleText",
  component: ToggleText,
};

export default meta;
type Story = StoryObj<typeof ToggleText>;

export const Default: Story = {};
