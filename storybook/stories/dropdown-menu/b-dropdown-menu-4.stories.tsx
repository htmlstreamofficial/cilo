import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuShortcuts } from "@/blocks/dropdown-menu/b-dropdown-menu-4";

const meta: Meta<typeof DropdownMenuShortcuts> = {
  title: "Blocks/DropdownMenu/DropdownMenuShortcuts",
  component: DropdownMenuShortcuts,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuShortcuts>;

export const Default: Story = {};
