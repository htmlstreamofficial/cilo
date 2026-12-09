import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleBasic } from "@/blocks/toggle/b-toggle-6";

const meta: Meta<typeof ToggleBasic> = {
  title: "Blocks/Toggle/ToggleBasic",
  component: ToggleBasic,
};

export default meta;
type Story = StoryObj<typeof ToggleBasic>;

export const Default: Story = {};
