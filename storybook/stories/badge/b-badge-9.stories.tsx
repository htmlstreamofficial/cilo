import type { Meta, StoryObj } from "@storybook/react-vite";

import { ChangeBadge } from "@/blocks/badge/b-badge-9";

const meta: Meta<typeof ChangeBadge> = {
  title: "Blocks/Badge/ChangeBadge",
  component: ChangeBadge,
};

export default meta;
type Story = StoryObj<typeof ChangeBadge>;

export const Default: Story = {};
