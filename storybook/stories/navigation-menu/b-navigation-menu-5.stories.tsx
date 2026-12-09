import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenuCurrentSection } from "@/blocks/navigation-menu/b-navigation-menu-5";

const meta: Meta<typeof NavigationMenuCurrentSection> = {
  title: "Blocks/NavigationMenu/NavigationMenuCurrentSection",
  component: NavigationMenuCurrentSection,
};

export default meta;
type Story = StoryObj<typeof NavigationMenuCurrentSection>;

export const Default: Story = {};
