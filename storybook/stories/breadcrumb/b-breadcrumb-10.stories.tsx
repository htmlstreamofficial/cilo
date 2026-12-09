import type { Meta, StoryObj } from "@storybook/react-vite";

import { RevealInPlaceBreadcrumb } from "@/blocks/breadcrumb/b-breadcrumb-10";

const meta: Meta<typeof RevealInPlaceBreadcrumb> = {
  title: "Blocks/Breadcrumb/RevealInPlaceBreadcrumb",
  component: RevealInPlaceBreadcrumb,
};

export default meta;
type Story = StoryObj<typeof RevealInPlaceBreadcrumb>;

export const Default: Story = {};
