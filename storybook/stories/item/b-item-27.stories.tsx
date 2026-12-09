import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedTileGrid } from "@/blocks/item/b-item-27";

const meta: Meta<typeof GroupedTileGrid> = {
  title: "Blocks/Item/GroupedTileGrid",
  component: GroupedTileGrid,
};

export default meta;
type Story = StoryObj<typeof GroupedTileGrid>;

export const Default: Story = {};
