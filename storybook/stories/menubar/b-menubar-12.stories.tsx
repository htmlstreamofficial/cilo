import type { Meta, StoryObj } from "@storybook/react-vite";

import { MenubarInDialog } from "@/blocks/menubar/b-menubar-12";

const meta: Meta<typeof MenubarInDialog> = {
  title: "Blocks/Menubar/MenubarInDialog",
  component: MenubarInDialog,
};

export default meta;
type Story = StoryObj<typeof MenubarInDialog>;

export const Default: Story = {};
