import type { Meta, StoryObj } from "@storybook/react-vite";

import { AppearanceMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-17";

const meta: Meta<typeof AppearanceMenu> = {
  title: "Blocks/DropdownMenu/AppearanceMenu",
  component: AppearanceMenu,
};

export default meta;
type Story = StoryObj<typeof AppearanceMenu>;

export const Default: Story = {};
