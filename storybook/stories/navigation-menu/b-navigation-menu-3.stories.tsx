import type { Meta, StoryObj } from "@storybook/react-vite";

import { ScrollingNavigationMenu } from "@/blocks/navigation-menu/b-navigation-menu-3";

const meta: Meta<typeof ScrollingNavigationMenu> = {
  title: "Blocks/NavigationMenu/ScrollingNavigationMenu",
  component: ScrollingNavigationMenu,
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof ScrollingNavigationMenu>;

export const Default: Story = {};
