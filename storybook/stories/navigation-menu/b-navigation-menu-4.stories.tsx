import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenuOverviewLink } from "@/blocks/navigation-menu/b-navigation-menu-4";

const meta: Meta<typeof NavigationMenuOverviewLink> = {
  title: "Blocks/NavigationMenu/NavigationMenuOverviewLink",
  component: NavigationMenuOverviewLink,
};

export default meta;
type Story = StoryObj<typeof NavigationMenuOverviewLink>;

export const Default: Story = {};
