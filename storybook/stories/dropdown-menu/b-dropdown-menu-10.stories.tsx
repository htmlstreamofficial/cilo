import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuDestructive } from "@/blocks/dropdown-menu/b-dropdown-menu-10";

const meta: Meta<typeof DropdownMenuDestructive> = {
  title: "Blocks/DropdownMenu/DropdownMenuDestructive",
  component: DropdownMenuDestructive,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuDestructive>;

export const Default: Story = {};
