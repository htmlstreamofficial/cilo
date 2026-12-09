import type { Meta, StoryObj } from "@storybook/react-vite";

import { BreadcrumbSeparatorDemo } from "@/blocks/breadcrumb/b-breadcrumb-3";

const meta: Meta<typeof BreadcrumbSeparatorDemo> = {
  title: "Blocks/Breadcrumb/BreadcrumbSeparatorDemo",
  component: BreadcrumbSeparatorDemo,
};

export default meta;
type Story = StoryObj<typeof BreadcrumbSeparatorDemo>;

export const Default: Story = {};
