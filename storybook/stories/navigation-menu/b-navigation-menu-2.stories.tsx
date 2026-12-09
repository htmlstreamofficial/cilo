import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenuCurrent } from "@/blocks/navigation-menu/b-navigation-menu-2";

const meta: Meta<typeof NavigationMenuCurrent> = {
  title: "Blocks/NavigationMenu/NavigationMenuCurrent",
  component: NavigationMenuCurrent,
};

export default meta;
type Story = StoryObj<typeof NavigationMenuCurrent>;

export const Default: Story = {};
