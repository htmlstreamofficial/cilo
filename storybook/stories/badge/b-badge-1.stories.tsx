import type { Meta, StoryObj } from "@storybook/react-vite";

import { BadgeDemo } from "@/blocks/badge/b-badge-1";

const meta: Meta<typeof BadgeDemo> = {
  title: "Blocks/Badge/BadgeDemo",
  component: BadgeDemo,
};

export default meta;
type Story = StoryObj<typeof BadgeDemo>;

export const Default: Story = {};
