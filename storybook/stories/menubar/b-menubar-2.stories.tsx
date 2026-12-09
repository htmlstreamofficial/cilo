import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarCheckbox } from "@/blocks/menubar/b-menubar-2";

const meta: Meta<typeof MenubarCheckbox> = {
  title: "Blocks/Menubar/MenubarCheckbox",
  component: MenubarCheckbox,
};

export default meta;
type Story = StoryObj<typeof MenubarCheckbox>;

export const Default: Story = {};
