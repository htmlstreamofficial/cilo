import type { Meta, StoryObj } from "@storybook/react-vite";

import { BadgeOverflowCount } from "@/blocks/badge/b-badge-7";

const meta: Meta<typeof BadgeOverflowCount> = {
  title: "Blocks/Badge/BadgeOverflowCount",
  component: BadgeOverflowCount,
};

export default meta;
type Story = StoryObj<typeof BadgeOverflowCount>;

export const Default: Story = {};
