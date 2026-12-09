import type { Meta, StoryObj } from "@storybook/react-vite";

import { BadgeAsLink } from "@/blocks/badge/b-badge-5";

const meta: Meta<typeof BadgeAsLink> = {
  title: "Blocks/Badge/BadgeAsLink",
  component: BadgeAsLink,
};

export default meta;
type Story = StoryObj<typeof BadgeAsLink>;

export const Default: Story = {};
