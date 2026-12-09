import type { Meta, StoryObj } from "@storybook/react-vite";

import { DropdownMenuComplex } from "@/blocks/dropdown-menu/b-dropdown-menu-12";

const meta: Meta<typeof DropdownMenuComplex> = {
  title: "Blocks/DropdownMenu/DropdownMenuComplex",
  component: DropdownMenuComplex,
};

export default meta;
type Story = StoryObj<typeof DropdownMenuComplex>;

export const Default: Story = {};
