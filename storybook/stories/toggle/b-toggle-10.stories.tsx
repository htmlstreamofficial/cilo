import type { Meta, StoryObj } from "@storybook/react-vite";

import { TogglePinMovesItem } from "@/blocks/toggle/b-toggle-10";

const meta: Meta<typeof TogglePinMovesItem> = {
  title: "Blocks/Toggle/TogglePinMovesItem",
  component: TogglePinMovesItem,
};

export default meta;
type Story = StoryObj<typeof TogglePinMovesItem>;

export const Default: Story = {};
