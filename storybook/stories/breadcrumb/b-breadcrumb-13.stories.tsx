import type { Meta, StoryObj } from "@storybook/react-vite";

import { RestrictedAncestorBreadcrumb } from "@/blocks/breadcrumb/b-breadcrumb-13";

const meta: Meta<typeof RestrictedAncestorBreadcrumb> = {
  title: "Blocks/Breadcrumb/RestrictedAncestorBreadcrumb",
  component: RestrictedAncestorBreadcrumb,
};

export default meta;
type Story = StoryObj<typeof RestrictedAncestorBreadcrumb>;

export const Default: Story = {};
