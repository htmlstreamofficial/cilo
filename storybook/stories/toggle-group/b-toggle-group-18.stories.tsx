import type { Meta, StoryObj } from "@storybook/react-vite";

import { CarKeyTiles } from "@/blocks/toggle-group/b-toggle-group-18";

const meta: Meta<typeof CarKeyTiles> = {
  title: "Blocks/ToggleGroup/CarKeyTiles",
  component: CarKeyTiles,
};

export default meta;
type Story = StoryObj<typeof CarKeyTiles>;

export const Default: Story = {};
