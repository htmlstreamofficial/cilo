import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuBasic } from "@/blocks/dropdown-menu/b-dropdown-menu-2";

const meta: Meta<typeof DropdownMenuBasic> = {
  title: "Blocks/DropdownMenu/DropdownMenuBasic",
  component: DropdownMenuBasic,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuBasic>;

export const Default: Story = {};
