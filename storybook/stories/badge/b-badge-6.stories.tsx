import type { Meta, StoryObj } from "@storybook/react-vite";

import { BadgeCustomColors } from "@/blocks/badge/b-badge-6";

const meta: Meta<typeof BadgeCustomColors> = {
  title: "Blocks/Badge/BadgeCustomColors",
  component: BadgeCustomColors,
};

export default meta;
type Story = StoryObj<typeof BadgeCustomColors>;

export const Default: Story = {};
