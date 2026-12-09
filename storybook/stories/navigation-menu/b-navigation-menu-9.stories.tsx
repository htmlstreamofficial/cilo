import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenuUnavailable } from "@/blocks/navigation-menu/b-navigation-menu-9";

const meta: Meta<typeof NavigationMenuUnavailable> = {
  title: "Blocks/NavigationMenu/NavigationMenuUnavailable",
  component: NavigationMenuUnavailable,
};

export default meta;
type Story = StoryObj<typeof NavigationMenuUnavailable>;

export const Default: Story = {};
