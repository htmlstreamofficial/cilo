import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuCheckboxes } from "@/blocks/dropdown-menu/b-dropdown-menu-6";

const meta: Meta<typeof DropdownMenuCheckboxes> = {
  title: "Blocks/DropdownMenu/DropdownMenuCheckboxes",
  component: DropdownMenuCheckboxes,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuCheckboxes>;

export const Default: Story = {};
