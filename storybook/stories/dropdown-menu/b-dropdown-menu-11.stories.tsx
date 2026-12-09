import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuAvatar } from "@/blocks/dropdown-menu/b-dropdown-menu-11";

const meta: Meta<typeof DropdownMenuAvatar> = {
  title: "Blocks/DropdownMenu/DropdownMenuAvatar",
  component: DropdownMenuAvatar,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuAvatar>;

export const Default: Story = {};
