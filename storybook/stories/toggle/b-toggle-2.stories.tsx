import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleOutline } from "@/blocks/toggle/b-toggle-2";

const meta: Meta<typeof ToggleOutline> = {
  title: "Blocks/Toggle/ToggleOutline",
  component: ToggleOutline,
};

export default meta;
type Story = StoryObj<typeof ToggleOutline>;

export const Default: Story = {};
