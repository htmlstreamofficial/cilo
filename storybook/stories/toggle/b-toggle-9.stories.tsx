import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleWithButtonIconText } from "@/blocks/toggle/b-toggle-9";

const meta: Meta<typeof ToggleWithButtonIconText> = {
  title: "Blocks/Toggle/ToggleWithButtonIconText",
  component: ToggleWithButtonIconText,
};

export default meta;
type Story = StoryObj<typeof ToggleWithButtonIconText>;

export const Default: Story = {};
