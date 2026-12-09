import type { Meta, StoryObj } from "@storybook/react-vite";

import { BadgeWithSpinner } from "@/blocks/badge/b-badge-4";

const meta: Meta<typeof BadgeWithSpinner> = {
  title: "Blocks/Badge/BadgeWithSpinner",
  component: BadgeWithSpinner,
};

export default meta;
type Story = StoryObj<typeof BadgeWithSpinner>;

export const Default: Story = {};
