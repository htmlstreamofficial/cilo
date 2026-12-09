import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuDemo } from "@/blocks/dropdown-menu/b-dropdown-menu-1";

const meta: Meta<typeof DropdownMenuDemo> = {
  title: "Blocks/DropdownMenu/DropdownMenuDemo",
  component: DropdownMenuDemo,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuDemo>;

export const Default: Story = {};
