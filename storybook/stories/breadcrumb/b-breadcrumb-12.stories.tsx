import type { Meta, StoryObj } from "@storybook/react-vite";

import { SectionsMenuBreadcrumb } from "@/blocks/breadcrumb/b-breadcrumb-12";

const meta: Meta<typeof SectionsMenuBreadcrumb> = {
  title: "Blocks/Breadcrumb/SectionsMenuBreadcrumb",
  component: SectionsMenuBreadcrumb,
};

export default meta;
type Story = StoryObj<typeof SectionsMenuBreadcrumb>;

export const Default: Story = {};
