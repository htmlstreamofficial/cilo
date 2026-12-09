import type { Meta, StoryObj } from "@storybook/react-vite";

import { ToggleSizes } from "@/blocks/toggle/b-toggle-4";

const meta: Meta<typeof ToggleSizes> = {
  title: "Blocks/Toggle/ToggleSizes",
  component: ToggleSizes,
};

export default meta;
type Story = StoryObj<typeof ToggleSizes>;

export const Default: Story = {};
