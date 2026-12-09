import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleWithButtonText } from "@/blocks/toggle/b-toggle-7";

const meta: Meta<typeof ToggleWithButtonText> = {
  title: "Blocks/Toggle/ToggleWithButtonText",
  component: ToggleWithButtonText,
};

export default meta;
type Story = StoryObj<typeof ToggleWithButtonText>;

export const Default: Story = {};
