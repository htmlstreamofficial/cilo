import type { Meta, StoryObj } from "@storybook/react-vite";

import { BreadcrumbBasic } from "@/blocks/breadcrumb/b-breadcrumb-2";

const meta: Meta<typeof BreadcrumbBasic> = {
  title: "Blocks/Breadcrumb/BreadcrumbBasic",
  component: BreadcrumbBasic,
};

export default meta;
type Story = StoryObj<typeof BreadcrumbBasic>;

export const Default: Story = {};
