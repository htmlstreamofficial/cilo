import type { Meta, StoryObj } from "@storybook/react-vite";

import { StatusDetailBadge } from "@/blocks/badge/b-badge-10";

const meta: Meta<typeof StatusDetailBadge> = {
  title: "Blocks/Badge/StatusDetailBadge",
  component: StatusDetailBadge,
};

export default meta;
type Story = StoryObj<typeof StatusDetailBadge>;

export const Default: Story = {};
