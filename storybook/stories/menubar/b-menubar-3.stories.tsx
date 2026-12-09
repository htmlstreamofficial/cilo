import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarRadio } from "@/blocks/menubar/b-menubar-3";

const meta: Meta<typeof MenubarRadio> = {
  title: "Blocks/Menubar/MenubarRadio",
  component: MenubarRadio,
};

export default meta;
type Story = StoryObj<typeof MenubarRadio>;

export const Default: Story = {};
