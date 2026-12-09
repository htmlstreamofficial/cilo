import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarIcons } from "@/blocks/menubar/b-menubar-5";

const meta: Meta<typeof MenubarIcons> = {
  title: "Blocks/Menubar/MenubarIcons",
  component: MenubarIcons,
};

export default meta;
type Story = StoryObj<typeof MenubarIcons>;

export const Default: Story = {};
