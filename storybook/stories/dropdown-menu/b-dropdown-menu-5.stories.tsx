import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuIcons } from "@/blocks/dropdown-menu/b-dropdown-menu-5";

const meta: Meta<typeof DropdownMenuIcons> = {
  title: "Blocks/DropdownMenu/DropdownMenuIcons",
  component: DropdownMenuIcons,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuIcons>;

export const Default: Story = {};
