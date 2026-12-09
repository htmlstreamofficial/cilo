import type { Meta, StoryObj } from "@storybook/react-vite";

import { MoveToMenu } from "@/blocks/dropdown-menu/b-dropdown-menu-22";

const meta: Meta<typeof MoveToMenu> = {
  title: "Blocks/DropdownMenu/MoveToMenu",
  component: MoveToMenu,
};

export default meta;
type Story = StoryObj<typeof MoveToMenu>;

export const Default: Story = {};
