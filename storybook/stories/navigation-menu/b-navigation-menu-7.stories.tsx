import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenuSplitParent } from "@/blocks/navigation-menu/b-navigation-menu-7";

const meta: Meta<typeof NavigationMenuSplitParent> = {
  title: "Blocks/NavigationMenu/NavigationMenuSplitParent",
  component: NavigationMenuSplitParent,
};

export default meta;
type Story = StoryObj<typeof NavigationMenuSplitParent>;

export const Default: Story = {};
