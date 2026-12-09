import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarDemo } from "@/blocks/menubar/b-menubar-1";

const meta: Meta<typeof MenubarDemo> = {
  title: "Blocks/Menubar/MenubarDemo",
  component: MenubarDemo,
};

export default meta;
type Story = StoryObj<typeof MenubarDemo>;

export const Default: Story = {};
