import type { Meta, StoryObj } from "@storybook/react-vite";

import { ShowMoreTagsBadge } from "@/blocks/badge/b-badge-15";

const meta: Meta<typeof ShowMoreTagsBadge> = {
  title: "Blocks/Badge/ShowMoreTagsBadge",
  component: ShowMoreTagsBadge,
};

export default meta;
type Story = StoryObj<typeof ShowMoreTagsBadge>;

export const Default: Story = {};
