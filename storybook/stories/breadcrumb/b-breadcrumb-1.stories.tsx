import type { Meta, StoryObj } from "@storybook/react-vite";

import { BreadcrumbDemo } from "@/blocks/breadcrumb/b-breadcrumb-1";

const meta: Meta<typeof BreadcrumbDemo> = {
  title: "Blocks/Breadcrumb/BreadcrumbDemo",
  component: BreadcrumbDemo,
};

export default meta;
type Story = StoryObj<typeof BreadcrumbDemo>;

export const Default: Story = {};
