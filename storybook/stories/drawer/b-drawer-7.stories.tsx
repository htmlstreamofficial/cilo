import type { Meta, StoryObj } from "@storybook/react-vite";

import { DrawerDialog } from "@/blocks/drawer/b-drawer-7";

const meta: Meta<typeof DrawerDialog> = {
  title: "Blocks/Drawer/DrawerDialog",
  component: DrawerDialog,
};

export default meta;
type Story = StoryObj<typeof DrawerDialog>;

export const Default: Story = {};
