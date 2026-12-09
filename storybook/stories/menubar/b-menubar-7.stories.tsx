import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarSides } from "@/blocks/menubar/b-menubar-7";

const meta: Meta<typeof MenubarSides> = {
  title: "Blocks/Menubar/MenubarSides",
  component: MenubarSides,
};

export default meta;
type Story = StoryObj<typeof MenubarSides>;

export const Default: Story = {};
