import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleDemo } from "@/blocks/toggle/b-toggle-1";

const meta: Meta<typeof ToggleDemo> = {
  title: "Blocks/Toggle/ToggleDemo",
  component: ToggleDemo,
};

export default meta;
type Story = StoryObj<typeof ToggleDemo>;

export const Default: Story = {};
