import type { Meta, StoryObj } from "@storybook/react-vite";

import { BreadcrumbEllipsisDemo } from "@/blocks/breadcrumb/b-breadcrumb-5";

const meta: Meta<typeof BreadcrumbEllipsisDemo> = {
  title: "Blocks/Breadcrumb/BreadcrumbEllipsisDemo",
  component: BreadcrumbEllipsisDemo,
};

export default meta;
type Story = StoryObj<typeof BreadcrumbEllipsisDemo>;

export const Default: Story = {};
