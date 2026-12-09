import type { Meta, StoryObj } from "@storybook/react-vite";

import { DrawerNonModal } from "@/blocks/drawer/b-drawer-5";

const meta: Meta<typeof DrawerNonModal> = {
  title: "Blocks/Drawer/DrawerNonModal",
  component: DrawerNonModal,
};

export default meta;
type Story = StoryObj<typeof DrawerNonModal>;

export const Default: Story = {};
