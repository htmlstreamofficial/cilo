import type { Meta, StoryObj } from "@storybook/react-vite";

import { FullPathBreadcrumb } from "@/blocks/breadcrumb/b-breadcrumb-11";

const meta: Meta<typeof FullPathBreadcrumb> = {
  title: "Blocks/Breadcrumb/FullPathBreadcrumb",
  component: FullPathBreadcrumb,
};

export default meta;
type Story = StoryObj<typeof FullPathBreadcrumb>;

export const Default: Story = {};
