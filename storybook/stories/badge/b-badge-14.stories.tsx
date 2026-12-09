import type { Meta, StoryObj } from "@storybook/react-vite";

import { CappedAttachedCountBadge } from "@/blocks/badge/b-badge-14";

const meta: Meta<typeof CappedAttachedCountBadge> = {
  title: "Blocks/Badge/CappedAttachedCountBadge",
  component: CappedAttachedCountBadge,
};

export default meta;
type Story = StoryObj<typeof CappedAttachedCountBadge>;

export const Default: Story = {};
