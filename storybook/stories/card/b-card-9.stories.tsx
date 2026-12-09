import type { Meta, StoryObj } from "@storybook/react-vite";

import { FactTiles } from "@/blocks/card/b-card-9";

const meta: Meta<typeof FactTiles> = {
  title: "Blocks/Card/FactTiles",
  component: FactTiles,
};

export default meta;
type Story = StoryObj<typeof FactTiles>;

export const Default: Story = {};
