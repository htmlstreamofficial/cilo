import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarBasic } from "@/blocks/menubar/b-menubar-6";

const meta: Meta<typeof MenubarBasic> = {
  title: "Blocks/Menubar/MenubarBasic",
  component: MenubarBasic,
};

export default meta;
type Story = StoryObj<typeof MenubarBasic>;

export const Default: Story = {};
