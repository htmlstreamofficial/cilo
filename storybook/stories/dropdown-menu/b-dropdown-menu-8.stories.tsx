import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuRadioGroupDemo } from "@/blocks/dropdown-menu/b-dropdown-menu-8";

const meta: Meta<typeof DropdownMenuRadioGroupDemo> = {
  title: "Blocks/DropdownMenu/DropdownMenuRadioGroupDemo",
  component: DropdownMenuRadioGroupDemo,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuRadioGroupDemo>;

export const Default: Story = {};
