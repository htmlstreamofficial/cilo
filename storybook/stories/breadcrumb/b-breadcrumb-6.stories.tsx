import type { Meta, StoryObj } from "@storybook/react-vite";

import { BreadcrumbLinkDemo } from "@/blocks/breadcrumb/b-breadcrumb-6";

const meta: Meta<typeof BreadcrumbLinkDemo> = {
  title: "Blocks/Breadcrumb/BreadcrumbLinkDemo",
  component: BreadcrumbLinkDemo,
};

export default meta;
type Story = StoryObj<typeof BreadcrumbLinkDemo>;

export const Default: Story = {};
