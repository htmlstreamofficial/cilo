import type { Meta, StoryObj } from "@storybook/react-vite";

import { BadgeWithIcon } from "@/blocks/badge/b-badge-3";

const meta: Meta<typeof BadgeWithIcon> = {
  title: "Blocks/Badge/BadgeWithIcon",
  component: BadgeWithIcon,
};

export default meta;
type Story = StoryObj<typeof BadgeWithIcon>;

export const Default: Story = {};
