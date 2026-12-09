import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarInsert } from "@/blocks/menubar/b-menubar-10";

const meta: Meta<typeof MenubarInsert> = {
  title: "Blocks/Menubar/MenubarInsert",
  component: MenubarInsert,
};

export default meta;
type Story = StoryObj<typeof MenubarInsert>;

export const Default: Story = {};
