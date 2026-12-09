import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuSubmenu } from "@/blocks/dropdown-menu/b-dropdown-menu-3";

const meta: Meta<typeof DropdownMenuSubmenu> = {
  title: "Blocks/DropdownMenu/DropdownMenuSubmenu",
  component: DropdownMenuSubmenu,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuSubmenu>;

export const Default: Story = {};
