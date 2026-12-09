import type { Meta, StoryObj } from "@storybook/react-vite";

import { GroupedMegaMenu } from "@/blocks/navigation-menu/b-navigation-menu-6";

const meta: Meta<typeof GroupedMegaMenu> = {
  title: "Blocks/NavigationMenu/GroupedMegaMenu",
  component: GroupedMegaMenu,
};

export default meta;
type Story = StoryObj<typeof GroupedMegaMenu>;

export const Default: Story = {};
