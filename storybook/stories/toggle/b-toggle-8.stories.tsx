import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleWithButtonIcon } from "@/blocks/toggle/b-toggle-8";

const meta: Meta<typeof ToggleWithButtonIcon> = {
  title: "Blocks/Toggle/ToggleWithButtonIcon",
  component: ToggleWithButtonIcon,
};

export default meta;
type Story = StoryObj<typeof ToggleWithButtonIcon>;

export const Default: Story = {};
