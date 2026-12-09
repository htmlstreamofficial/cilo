import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarSubmenu } from "@/blocks/menubar/b-menubar-4";

const meta: Meta<typeof MenubarSubmenu> = {
  title: "Blocks/Menubar/MenubarSubmenu",
  component: MenubarSubmenu,
};

export default meta;
type Story = StoryObj<typeof MenubarSubmenu>;

export const Default: Story = {};
