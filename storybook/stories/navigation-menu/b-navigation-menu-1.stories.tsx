import type { Meta, StoryObj } from "@storybook/react-vite";

import { NavigationMenuBasic } from "@/blocks/navigation-menu/b-navigation-menu-1";

const meta: Meta<typeof NavigationMenuBasic> = {
  title: "Blocks/NavigationMenu/NavigationMenuBasic",
  component: NavigationMenuBasic,
  decorators: [
    (Story) => (
      <div className="flex min-h-96 items-start justify-center">
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof NavigationMenuBasic>;

export const Default: Story = {};
