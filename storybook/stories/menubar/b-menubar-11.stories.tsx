import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarDestructive } from "@/blocks/menubar/b-menubar-11";

const meta: Meta<typeof MenubarDestructive> = {
  title: "Blocks/Menubar/MenubarDestructive",
  component: MenubarDestructive,
};

export default meta;
type Story = StoryObj<typeof MenubarDestructive>;

export const Default: Story = {};
