import type { Meta, StoryObj } from "@storybook/react-vite";

import { BadgeVariants } from "@/blocks/badge/b-badge-2";

const meta: Meta<typeof BadgeVariants> = {
  title: "Blocks/Badge/BadgeVariants",
  component: BadgeVariants,
};

export default meta;
type Story = StoryObj<typeof BadgeVariants>;

export const Default: Story = {};
