import type { Meta, StoryObj } from "@storybook/react-vite";

import { StarredRowsThatSurviveSorting } from "@/blocks/item/b-item-22";

const meta: Meta<typeof StarredRowsThatSurviveSorting> = {
  title: "Blocks/Item/StarredRowsThatSurviveSorting",
  component: StarredRowsThatSurviveSorting,
};

export default meta;
type Story = StoryObj<typeof StarredRowsThatSurviveSorting>;

export const Default: Story = {};
