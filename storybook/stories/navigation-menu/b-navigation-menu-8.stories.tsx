import type { Meta, StoryObj } from "@storybook/react-vite";

import { CompactNavigationMenu } from "@/blocks/navigation-menu/b-navigation-menu-8";

const meta: Meta<typeof CompactNavigationMenu> = {
  title: "Blocks/NavigationMenu/CompactNavigationMenu",
  component: CompactNavigationMenu,
};

export default meta;
type Story = StoryObj<typeof CompactNavigationMenu>;

export const Default: Story = {};

export const Compact: Story = {
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};
