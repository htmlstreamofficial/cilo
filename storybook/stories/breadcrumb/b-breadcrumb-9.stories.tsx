import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShrinkingBreadcrumb } from "@/blocks/breadcrumb/b-breadcrumb-9";

const meta: Meta<typeof ShrinkingBreadcrumb> = {
  title: "Blocks/Breadcrumb/ShrinkingBreadcrumb",
  component: ShrinkingBreadcrumb,
};

export default meta;
type Story = StoryObj<typeof ShrinkingBreadcrumb>;

export const Default: Story = {};
