import type { Meta, StoryObj } from "@storybook/react-vite";

import { UnsavedChangesDrawer } from "@/blocks/drawer/b-drawer-14";

const meta: Meta<typeof UnsavedChangesDrawer> = {
  title: "Blocks/Drawer/UnsavedChangesDrawer",
  component: UnsavedChangesDrawer,
};

export default meta;
type Story = StoryObj<typeof UnsavedChangesDrawer>;

export const Default: Story = {};
